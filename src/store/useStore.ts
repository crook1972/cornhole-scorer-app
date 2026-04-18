import { create } from 'zustand';
import {
  GameState,
  GameHistory,
  PlayerConfig,
  ThrowResult,
  Round,
  AppSettings,
  BagState,
} from '../types';
import {
  loadHistory,
  saveGame,
  loadSettings,
  saveSettings,
} from '../services/storage';
import { bagStateToPoints } from '../services/detection';
import { announceThrow, announceRoundEnd, announceGameOver, setCalloutMode } from '../services/voice';

interface AppState {
  // Game
  game: GameState | null;
  history: GameHistory[];
  
  // Settings
  settings: AppSettings;

  // Actions
  loadData: () => Promise<void>;
  updateSettings: (partial: Partial<AppSettings>) => void;
  
  // Game flow
  startNewGame: (playerA: PlayerConfig, playerB: PlayerConfig) => void;
  recordThrow: (playerId: 'A' | 'B', bagState: BagState, confidence: number) => void;
  undoLastThrow: () => void;
  editThrow: (throwId: string, newState: BagState) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
}

const THROWS_PER_ROUND = 8; // 4 bags per player per round

const defaultSettings: AppSettings = {
  voiceCallouts: 'every_throw',
  targetScore: 21,
  bustRule: false,
  hapticEnabled: true,
  showConfidence: false,
  cameraPosition: 'behind',
};

export const useStore = create<AppState>((set, get) => ({
  game: null,
  history: [],
  settings: defaultSettings,

  loadData: async () => {
    const [history, settings] = await Promise.all([
      loadHistory(),
      loadSettings(),
    ]);
    const s = settings || defaultSettings;
    setCalloutMode(s.voiceCallouts);
    set({ history, settings: s });
  },

  updateSettings: (partial) => {
    const settings = { ...get().settings, ...partial };
    if (partial.voiceCallouts) setCalloutMode(partial.voiceCallouts);
    set({ settings });
    saveSettings(settings);
  },

  startNewGame: (playerA, playerB) => {
    const game: GameState = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      status: 'active',
      playerA,
      playerB,
      rounds: [{
        number: 1,
        throws: [],
        playerAScore: 0,
        playerBScore: 0,
      }],
      currentRound: 1,
      throwsInCurrentRound: 0,
      scoreA: 0,
      scoreB: 0,
      targetScore: get().settings.targetScore,
      bustRule: get().settings.bustRule,
      startedAt: Date.now(),
    };
    set({ game });
  },

  recordThrow: (playerId, bagState, confidence) => {
    const { game, settings } = get();
    if (!game || game.status !== 'active') return;

    const points = bagStateToPoints(bagState);
    const throwResult: ThrowResult = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      playerId,
      bagState,
      points,
      confidence,
      timestamp: Date.now(),
      roundNumber: game.currentRound,
    };

    const currentRound = game.rounds[game.rounds.length - 1];
    const updatedRound: Round = {
      ...currentRound,
      throws: [...currentRound.throws, throwResult],
      playerAScore: currentRound.playerAScore + (playerId === 'A' ? points : 0),
      playerBScore: currentRound.playerBScore + (playerId === 'B' ? points : 0),
    };

    let newScoreA = game.scoreA + (playerId === 'A' ? points : 0);
    let newScoreB = game.scoreB + (playerId === 'B' ? points : 0);

    // Bust rule
    if (game.bustRule) {
      if (newScoreA > game.targetScore) newScoreA = game.scoreA;
      if (newScoreB > game.targetScore) newScoreB = game.scoreB;
    }

    const throwsInRound = game.throwsInCurrentRound + 1;
    const roundComplete = throwsInRound >= THROWS_PER_ROUND;

    // Voice callout
    const playerName = playerId === 'A' ? game.playerA.name : game.playerB.name;
    announceThrow(playerName, points, newScoreA, newScoreB, game.playerA.name, game.playerB.name);

    // Check for game over
    const gameOver = newScoreA >= game.targetScore || newScoreB >= game.targetScore;

    if (gameOver) {
      const winner = newScoreA >= game.targetScore ? 'A' : 'B';
      const winnerName = winner === 'A' ? game.playerA.name : game.playerB.name;
      announceGameOver(winnerName, newScoreA, newScoreB, game.playerA.name, game.playerB.name);

      const updatedRounds = [...game.rounds.slice(0, -1), updatedRound];
      const finishedGame: GameState = {
        ...game,
        rounds: updatedRounds,
        scoreA: newScoreA,
        scoreB: newScoreB,
        status: 'finished',
        finishedAt: Date.now(),
      };
      set({ game: finishedGame });

      // Save to history
      const historyEntry: GameHistory = {
        id: game.id,
        playerA: game.playerA,
        playerB: game.playerB,
        finalScoreA: newScoreA,
        finalScoreB: newScoreB,
        winner,
        rounds: game.currentRound,
        duration: Date.now() - game.startedAt,
        date: Date.now(),
        throwResults: updatedRounds.flatMap((r) => r.throws),
      };
      saveGame(historyEntry);
      get().loadData(); // refresh history
      return;
    }

    if (roundComplete) {
      announceRoundEnd(game.currentRound, newScoreA, newScoreB, game.playerA.name, game.playerB.name);

      const newRound: Round = {
        number: game.currentRound + 1,
        throws: [],
        playerAScore: 0,
        playerBScore: 0,
      };

      set({
        game: {
          ...game,
          rounds: [...game.rounds.slice(0, -1), updatedRound, newRound],
          currentRound: game.currentRound + 1,
          throwsInCurrentRound: 0,
          scoreA: newScoreA,
          scoreB: newScoreB,
        },
      });
    } else {
      set({
        game: {
          ...game,
          rounds: [...game.rounds.slice(0, -1), updatedRound],
          throwsInCurrentRound: throwsInRound,
          scoreA: newScoreA,
          scoreB: newScoreB,
        },
      });
    }
  },

  undoLastThrow: () => {
    const { game } = get();
    if (!game || game.status !== 'active') return;

    const currentRound = game.rounds[game.rounds.length - 1];
    if (currentRound.throws.length === 0) return;

    const lastThrow = currentRound.throws[currentRound.throws.length - 1];
    const updatedRound: Round = {
      ...currentRound,
      throws: currentRound.throws.slice(0, -1),
      playerAScore: currentRound.playerAScore - (lastThrow.playerId === 'A' ? lastThrow.points : 0),
      playerBScore: currentRound.playerBScore - (lastThrow.playerId === 'B' ? lastThrow.points : 0),
    };

    set({
      game: {
        ...game,
        rounds: [...game.rounds.slice(0, -1), updatedRound],
        throwsInCurrentRound: game.throwsInCurrentRound - 1,
        scoreA: game.scoreA - (lastThrow.playerId === 'A' ? lastThrow.points : 0),
        scoreB: game.scoreB - (lastThrow.playerId === 'B' ? lastThrow.points : 0),
      },
    });
  },

  editThrow: (throwId, newState) => {
    const { game } = get();
    if (!game) return;

    let scoreDeltaA = 0;
    let scoreDeltaB = 0;

    const updatedRounds = game.rounds.map((round) => {
      const throwIdx = round.throws.findIndex((t) => t.id === throwId);
      if (throwIdx === -1) return round;

      const oldThrow = round.throws[throwIdx];
      const newPoints = bagStateToPoints(newState);
      const pointsDiff = newPoints - oldThrow.points;

      if (oldThrow.playerId === 'A') scoreDeltaA += pointsDiff;
      else scoreDeltaB += pointsDiff;

      const updatedThrows = [...round.throws];
      updatedThrows[throwIdx] = { ...oldThrow, bagState: newState, points: newPoints };

      return {
        ...round,
        throws: updatedThrows,
        playerAScore: round.playerAScore + (oldThrow.playerId === 'A' ? pointsDiff : 0),
        playerBScore: round.playerBScore + (oldThrow.playerId === 'B' ? pointsDiff : 0),
      };
    });

    set({
      game: {
        ...game,
        rounds: updatedRounds,
        scoreA: game.scoreA + scoreDeltaA,
        scoreB: game.scoreB + scoreDeltaB,
      },
    });
  },

  pauseGame: () => {
    const { game } = get();
    if (game && game.status === 'active') {
      set({ game: { ...game, status: 'paused' } });
    }
  },

  resumeGame: () => {
    const { game } = get();
    if (game && game.status === 'paused') {
      set({ game: { ...game, status: 'active' } });
    }
  },

  endGame: () => {
    const { game } = get();
    if (!game) return;

    const winner = game.scoreA >= game.scoreB ? 'A' : 'B';
    const historyEntry: GameHistory = {
      id: game.id,
      playerA: game.playerA,
      playerB: game.playerB,
      finalScoreA: game.scoreA,
      finalScoreB: game.scoreB,
      winner,
      rounds: game.currentRound,
      duration: Date.now() - game.startedAt,
      date: Date.now(),
      throwResults: game.rounds.flatMap((r) => r.throws),
    };
    saveGame(historyEntry);
    set({ game: { ...game, status: 'finished', finishedAt: Date.now() } });
    get().loadData();
  },
}));
