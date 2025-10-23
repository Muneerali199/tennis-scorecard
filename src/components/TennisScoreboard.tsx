import { useState } from 'react';
import { Play, X } from 'lucide-react';

interface ScoreboardState {
  playerA: string;
  playerB: string;
  gameScoreA: number;
  gameScoreB: number;
  setScoreA: number;
  setScoreB: number;
  matchPoint: boolean;
}

export default function TennisScoreboard() {
  const [isVisible, setIsVisible] = useState(true);
  const [scoreData] = useState<ScoreboardState>({
    playerA: 'Player A',
    playerB: 'Player B',
    gameScoreA: 0,
    gameScoreB: 0,
    setScoreA: 0,
    setScoreB: 0,
    matchPoint: true,
  });

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8">
      <div className="mb-8 flex gap-4">
        <button
          onClick={() => setIsVisible(true)}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
        >
          <Play size={20} />
          Show
        </button>
        <button
          onClick={() => setIsVisible(false)}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
        >
          <X size={20} />
          Hide
        </button>
      </div>

      <div className="relative">
        <div
          className={`scoreboard-container ${
            isVisible ? 'expanded' : 'collapsed'
          }`}
        >
          {/* Match Point Label */}
          <div className="match-point-label">
            <span>Match Point</span>
          </div>

          {/* Main Scoreboard */}
          <div className="scoreboard-main">
            {/* Player Names Section */}
            <div className="player-names-section">
              <div className="player-name player-a">{scoreData.playerA}</div>
              <div className="player-name player-b">{scoreData.playerB}</div>
            </div>

            {/* Game Scores (Center) */}
            <div className="game-scores-section">
              <div className="game-score game-score-a">{scoreData.gameScoreA}</div>
              <div className="game-score game-score-b">{scoreData.gameScoreB}</div>
            </div>

            {/* Set Scores (Right) */}
            <div className="set-scores-section">
              <div className="set-score set-score-a">{scoreData.setScoreA}</div>
              <div className="set-score set-score-b">{scoreData.setScoreB}</div>
            </div>

            {/* Extra Set Score (Far Right) */}
            <div className="extra-set-section">
              <div className="extra-set extra-set-a">0</div>
              <div className="extra-set extra-set-b">0</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-gray-500 text-sm">
        <p className="text-center">
          Click "Hide" to see elements collapse to center, "Show" to expand
        </p>
      </div>
    </div>
  );
}
