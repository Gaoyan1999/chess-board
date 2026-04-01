import { useState } from 'react';
import {
  bestMovesBlack,
  bestMovesWhite,
  chatMessages,
  type BestMoveEntry,
} from '../chess/mockCopy';

function RefreshIcon() {
  return (
    <svg className="cb-panel-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 12a8 8 0 0113.657-5.657M20 12a8 8 0 01-13.657 5.657M4 12H1m19 0h3M4 12l2-2m14 2l-2 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RobotIcon() {
  return (
    <svg className="cb-panel-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="6"
        y="8"
        width="12"
        height="10"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="10" cy="12" r="1.2" fill="currentColor" />
      <circle cx="14" cy="12" r="1.2" fill="currentColor" />
      <path
        d="M12 4v3M9 4h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const rankClass: Record<BestMoveEntry['rank'], string> = {
  best: 'cb-move-card--best',
  good: 'cb-move-card--good',
  alt: 'cb-move-card--alt',
  alt2: 'cb-move-card--bad',
};

type Side = 'white' | 'black';

export function RightPanel() {
  const [side, setSide] = useState<Side>('white');
  const moves = side === 'white' ? bestMovesWhite : bestMovesBlack;

  return (
    <aside className="cb-col cb-col--right">
      <section className="cb-card cb-card--moves">
        <div className="cb-card-head">
          <RefreshIcon />
          <h2 className="cb-card-title">Best Move</h2>
        </div>

        <div
          className="cb-best-side-tabs"
          role="tablist"
          aria-label="Side to move for suggestions"
        >
          <button
            type="button"
            role="tab"
            id="best-tab-white"
            aria-selected={side === 'white'}
            aria-controls="best-moves-panel"
            className={`cb-tab cb-tab--side ${side === 'white' ? 'cb-tab--active' : ''}`}
            onClick={() => setSide('white')}
          >
            White
          </button>
          <button
            type="button"
            role="tab"
            id="best-tab-black"
            aria-selected={side === 'black'}
            aria-controls="best-moves-panel"
            className={`cb-tab cb-tab--side ${side === 'black' ? 'cb-tab--active' : ''}`}
            onClick={() => setSide('black')}
          >
            Black
          </button>
        </div>

        <ul
          id="best-moves-panel"
          role="tabpanel"
          aria-labelledby={
            side === 'white' ? 'best-tab-white' : 'best-tab-black'
          }
          className="cb-move-list"
        >
          {moves.map((m, i) => (
            <li
              key={`${side}-${m.rank}-${i}`}
              className={`cb-move-card ${rankClass[m.rank]}`}
            >
              <div className="cb-move-card-top">
                <span className="cb-move-label">{m.label}</span>
                <span
                  className="cb-move-winrate"
                  title="Estimated win-rate gain"
                >
                  {m.winRateDelta}
                </span>
              </div>
              <div className="cb-move-detail">{m.detail}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="cb-card cb-card--chat">
        <div className="cb-chat-head">
          <div className="cb-card-head cb-card-head--inline">
            <RobotIcon />
            <h2 className="cb-card-title">AI-Analysis</h2>
          </div>
          <div className="cb-select-wrap">
            <select
              className="cb-select"
              defaultValue="ollama"
              aria-label="Model"
            >
              <option value="ollama">Ollama</option>
            </select>
          </div>
        </div>
        <div className="cb-chat-body">
          <div className="cb-chat-msg cb-chat-msg--user">
            {chatMessages.user}
          </div>
          <div className="cb-chat-msg cb-chat-msg--bot">
            {chatMessages.assistant}
          </div>
        </div>
        <div className="cb-chat-input-wrap">
          <input
            type="text"
            className="cb-chat-input"
            placeholder="Ask Anything"
            readOnly
            aria-label="Ask the AI"
          />
        </div>
      </section>
    </aside>
  );
}
