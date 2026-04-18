import * as Speech from 'expo-speech';

type CalloutMode = 'every_throw' | 'end_of_round' | 'silent';

let mode: CalloutMode = 'every_throw';
let isSpeaking = false;

export function setCalloutMode(m: CalloutMode) {
  mode = m;
}

export function getCalloutMode(): CalloutMode {
  return mode;
}

export async function announceThrow(
  playerName: string,
  points: number,
  scoreA: number,
  scoreB: number,
  playerAName: string,
  playerBName: string,
): Promise<void> {
  if (mode !== 'every_throw') return;

  let text: string;
  if (points === 3) {
    text = `${playerName} scores 3! In the hole!`;
  } else if (points === 1) {
    text = `${playerName} on the board for 1.`;
  } else {
    text = `${playerName}, off the board.`;
  }

  text += ` Score: ${playerAName} ${scoreA}, ${playerBName} ${scoreB}.`;
  await speak(text);
}

export async function announceRoundEnd(
  roundNumber: number,
  scoreA: number,
  scoreB: number,
  playerAName: string,
  playerBName: string,
): Promise<void> {
  if (mode === 'silent') return;

  const text = `End of round ${roundNumber}. ${playerAName} has ${scoreA}, ${playerBName} has ${scoreB}.`;
  await speak(text);
}

export async function announceGameOver(
  winnerName: string,
  finalScoreA: number,
  finalScoreB: number,
  playerAName: string,
  playerBName: string,
): Promise<void> {
  if (mode === 'silent') return;

  const text = `Game over! ${winnerName} wins! Final score: ${playerAName} ${finalScoreA}, ${playerBName} ${finalScoreB}.`;
  await speak(text);
}

async function speak(text: string): Promise<void> {
  return new Promise<void>((resolve) => {
    if (isSpeaking) {
      Speech.stop();
    }
    isSpeaking = true;
    Speech.speak(text, {
      language: 'en-US',
      pitch: 1.0,
      rate: 1.05,
      onDone: () => { isSpeaking = false; resolve(); },
      onError: () => { isSpeaking = false; resolve(); },
      onStopped: () => { isSpeaking = false; resolve(); },
    });
  });
}

export function stopSpeaking() {
  if (isSpeaking) {
    Speech.stop();
    isSpeaking = false;
  }
}
