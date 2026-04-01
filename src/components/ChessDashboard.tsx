import { useState } from 'react';
import { ChessBoard } from './ChessBoard';
import { GameHeader } from './GameHeader';
import { LeftPanel } from './LeftPanel';
import { RightPanel } from './RightPanel';

export function ChessDashboard() {
  const [boardTab, setBoardTab] = useState<'live' | 'digital'>('live');

  return (
    <div className="cb-app">
      <GameHeader />

      <div className="cb-main">
        <LeftPanel />

        <main className="cb-col cb-col--center">
          <div className="cb-board-tabs">
            <button
              type="button"
              className={`cb-tab ${boardTab === 'live' ? 'cb-tab--active' : ''}`}
              onClick={() => setBoardTab('live')}
            >
              Live Board
            </button>
            <button
              type="button"
              className={`cb-tab ${boardTab === 'digital' ? 'cb-tab--active' : ''}`}
              onClick={() => setBoardTab('digital')}
            >
              Digital Board
            </button>
          </div>
          <div className="cb-board-stage">
            {boardTab === 'live' ? (
              <div className="cb-live-board-wrap">
                <img
                  src="/live-board.png"
                  alt="Live board: physical chess set in starting position"
                  className="cb-live-board-img"
                  decoding="async"
                />
              </div>
            ) : (
              <ChessBoard />
            )}
          </div>
        </main>

        <RightPanel />
      </div>
    </div>
  );
}
