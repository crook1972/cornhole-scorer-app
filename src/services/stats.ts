import { GameHistory, PlayerStats, ThrowResult } from '../types';
import { loadHistory } from './storage';

export function calculateStats(playerName: string, history: GameHistory[]): PlayerStats {
  const playerGames = history.filter(
    (g) => g.playerA.name === playerName || g.playerB.name === playerName
  );

  if (playerGames.length === 0) {
    return {
      gamesPlayed: 0,
      gamesWon: 0,
      totalThrows: 0,
      onBoardCount: 0,
      inHoleCount: 0,
      offBoardCount: 0,
      accuracyPercent: 0,
      holeInRate: 0,
      avgPointsPerRound: 0,
      bestStreak: 0,
      currentStreak: 0,
    };
  }

  let gamesWon = 0;
  let totalThrows = 0;
  let onBoard = 0;
  let inHole = 0;
  let offBoard = 0;
  let totalPoints = 0;
  let totalRounds = 0;
  let currentStreak = 0;
  let bestStreak = 0;

  // Process games in chronological order for streak tracking
  const sorted = [...playerGames].sort((a, b) => a.date - b.date);

  for (const game of sorted) {
    const isA = game.playerA.name === playerName;
    const won = (isA && game.winner === 'A') || (!isA && game.winner === 'B');
    
    if (won) {
      gamesWon++;
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }

    const playerThrows = game.throwResults.filter(
      (t) => (isA && t.playerId === 'A') || (!isA && t.playerId === 'B')
    );

    for (const t of playerThrows) {
      totalThrows++;
      totalPoints += t.points;
      if (t.bagState === 'on_board') onBoard++;
      else if (t.bagState === 'in_hole') inHole++;
      else offBoard++;
    }

    totalRounds += game.rounds;
  }

  return {
    gamesPlayed: playerGames.length,
    gamesWon,
    totalThrows,
    onBoardCount: onBoard,
    inHoleCount: inHole,
    offBoardCount: offBoard,
    accuracyPercent: totalThrows > 0 ? ((onBoard + inHole) / totalThrows) * 100 : 0,
    holeInRate: totalThrows > 0 ? (inHole / totalThrows) * 100 : 0,
    avgPointsPerRound: totalRounds > 0 ? totalPoints / totalRounds : 0,
    bestStreak,
    currentStreak,
  };
}

export async function getPlayerStats(playerName: string): Promise<PlayerStats> {
  const history = await loadHistory();
  return calculateStats(playerName, history);
}
