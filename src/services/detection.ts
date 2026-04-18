/**
 * Bag Detection & Scoring Service
 * 
 * MVP approach:
 * - Uses camera frames to detect bags on/near the board
 * - Color classification to assign bags to players
 * - Board calibration to determine bag position (on board, in hole, off)
 * 
 * For MVP, we use a simplified computer vision approach:
 * 1. Board detection via corner markers or manual calibration
 * 2. Bag detection via color blob analysis
 * 3. Position scoring based on bag center relative to board/hole geometry
 * 
 * Future: Replace with TFLite YOLO model for higher accuracy
 */

import { BoardCalibration, DetectedBag, BagState, PlayerConfig } from '../types';

let calibration: BoardCalibration | null = null;

export function setCalibration(cal: BoardCalibration) {
  calibration = cal;
}

export function getCalibration(): BoardCalibration | null {
  return calibration;
}

/**
 * Determine bag state based on position relative to calibrated board
 */
export function classifyBagPosition(
  bagX: number,
  bagY: number,
  cal: BoardCalibration,
): BagState {
  // Check if bag is in the hole
  const dx = bagX - cal.holeCenter.x;
  const dy = bagY - cal.holeCenter.y;
  const distToHole = Math.sqrt(dx * dx + dy * dy);
  
  if (distToHole <= cal.holeRadius * 1.2) {
    return 'in_hole';
  }

  // Check if bag is on the board using point-in-polygon
  if (isPointInQuad(bagX, bagY, cal.corners)) {
    return 'on_board';
  }

  return 'off_board';
}

/**
 * Simple point-in-quadrilateral test
 */
function isPointInQuad(
  px: number,
  py: number,
  corners: { x: number; y: number }[],
): boolean {
  if (corners.length !== 4) return false;

  let inside = false;
  for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
    const xi = corners[i].x, yi = corners[i].y;
    const xj = corners[j].x, yj = corners[j].y;

    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Match a detected bag color to a player based on color distance
 */
export function classifyBagOwner(
  bagColorRGB: number[],
  playerA: PlayerConfig,
  playerB: PlayerConfig,
): { playerId: 'A' | 'B'; confidence: number } {
  const distA = colorDistance(bagColorRGB, hexToRGB(playerA.bagColor));
  const distB = colorDistance(bagColorRGB, hexToRGB(playerB.bagColor));

  const total = distA + distB;
  if (total === 0) return { playerId: 'A', confidence: 0.5 };

  if (distA < distB) {
    return { playerId: 'A', confidence: 1 - distA / total };
  } else {
    return { playerId: 'B', confidence: 1 - distB / total };
  }
}

function colorDistance(a: number[], b: number[]): number {
  return Math.sqrt(
    Math.pow(a[0] - b[0], 2) +
    Math.pow(a[1] - b[1], 2) +
    Math.pow(a[2] - b[2], 2)
  );
}

function hexToRGB(hex: string): number[] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.substring(0, 2), 16),
    parseInt(h.substring(2, 4), 16),
    parseInt(h.substring(4, 6), 16),
  ];
}

/**
 * Score a bag state to points
 */
export function bagStateToPoints(state: BagState): number {
  switch (state) {
    case 'in_hole': return 3;
    case 'on_board': return 1;
    case 'off_board': return 0;
  }
}

/**
 * Detect motion stabilization
 * Returns true when frame difference drops below threshold
 * (indicating bag has settled)
 */
export function isMotionSettled(
  frameDiffs: number[],
  threshold: number = 0.02,
  windowSize: number = 5,
): boolean {
  if (frameDiffs.length < windowSize) return false;
  const recent = frameDiffs.slice(-windowSize);
  const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
  return avg < threshold;
}

/**
 * Process a scored throw — aggregate detection results
 * In MVP, this is called after manual confirmation or auto-detection
 */
export function processThrowDetection(
  bags: DetectedBag[],
  previousBags: DetectedBag[],
  playerA: PlayerConfig,
  playerB: PlayerConfig,
  cal: BoardCalibration,
): DetectedBag | null {
  // Find new bags (not in previous frame)
  const newBags = bags.filter((bag) => {
    return !previousBags.some(
      (prev) =>
        Math.abs(prev.x - bag.x) < 20 && Math.abs(prev.y - bag.y) < 20
    );
  });

  if (newBags.length === 0) return null;

  // Take the newest detected bag
  const bag = newBags[0];
  bag.state = classifyBagPosition(bag.x, bag.y, cal);
  
  const owner = classifyBagOwner(bag.dominantColor, playerA, playerB);
  bag.playerId = owner.playerId;
  bag.confidence = Math.min(bag.confidence, owner.confidence);

  return bag;
}
