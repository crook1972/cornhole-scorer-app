// === Game Types ===

export type BagState = 'on_board' | 'in_hole' | 'off_board';

export interface ThrowResult {
  id: string;
  playerId: 'A' | 'B';
  bagState: BagState;
  points: number; // 0, 1, or 3
  confidence: number; // 0-1 detection confidence
  timestamp: number;
  roundNumber: number;
  thumbnail?: string; // captured frame URI
}

export interface Round {
  number: number;
  throws: ThrowResult[];
  playerAScore: number;
  playerBScore: number;
}

export interface PlayerConfig {
  name: string;
  bagColor: string; // hex color
  bagColorName: string; // "Red", "Blue", etc.
  bagColorSamples?: number[][]; // HSV sample ranges from calibration
}

export interface GameState {
  id: string;
  status: 'setup' | 'calibrating' | 'active' | 'paused' | 'finished';
  playerA: PlayerConfig;
  playerB: PlayerConfig;
  rounds: Round[];
  currentRound: number;
  throwsInCurrentRound: number;
  scoreA: number;
  scoreB: number;
  targetScore: number; // typically 21
  bustRule: boolean; // go back to previous score on bust
  startedAt: number;
  finishedAt?: number;
}

export interface GameHistory {
  id: string;
  playerA: PlayerConfig;
  playerB: PlayerConfig;
  finalScoreA: number;
  finalScoreB: number;
  winner: 'A' | 'B';
  rounds: number;
  duration: number; // ms
  date: number;
  throwResults: ThrowResult[];
}

// === Stats Types ===

export interface PlayerStats {
  gamesPlayed: number;
  gamesWon: number;
  totalThrows: number;
  onBoardCount: number;
  inHoleCount: number;
  offBoardCount: number;
  accuracyPercent: number; // (on_board + in_hole) / total
  holeInRate: number; // in_hole / total
  avgPointsPerRound: number;
  bestStreak: number;
  currentStreak: number;
}

// === Camera/Detection Types ===

export interface BoardCalibration {
  corners: { x: number; y: number }[];
  holeCenter: { x: number; y: number };
  holeRadius: number;
  boardWidth: number;
  boardHeight: number;
}

export interface DetectedBag {
  x: number;
  y: number;
  width: number;
  height: number;
  dominantColor: number[]; // RGB
  confidence: number;
  state: BagState;
  playerId?: 'A' | 'B';
}

// === Settings ===

export interface AppSettings {
  voiceCallouts: 'every_throw' | 'end_of_round' | 'silent';
  targetScore: number;
  bustRule: boolean;
  hapticEnabled: boolean;
  showConfidence: boolean;
  cameraPosition: 'behind' | 'above' | 'side';
}

// === Tournament ===

export interface TournamentMatch {
  id: string;
  round: number;
  playerA: string;
  playerB: string;
  scoreA?: number;
  scoreB?: number;
  winner?: string;
  status: 'pending' | 'active' | 'complete';
}

export interface Tournament {
  id: string;
  name: string;
  format: 'single_elimination';
  players: string[];
  matches: TournamentMatch[];
  status: 'setup' | 'active' | 'complete';
  createdAt: number;
}
