const FLAG_US = (
  <svg className="cb-flag" viewBox="0 0 24 16" aria-hidden>
    <rect width="24" height="16" fill="#b22234" rx="1" />
    <path fill="#fff" d="M0 2h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z" />
    <rect width="10" height="9" fill="#3c3b6e" />
    <g fill="#fff">
      <circle cx="1.8" cy="1.6" r="0.45" />
      <circle cx="4.2" cy="1.6" r="0.45" />
      <circle cx="6.6" cy="1.6" r="0.45" />
      <circle cx="3" cy="3.2" r="0.45" />
      <circle cx="5.4" cy="3.2" r="0.45" />
      <circle cx="7.8" cy="3.2" r="0.45" />
      <circle cx="1.8" cy="4.8" r="0.45" />
      <circle cx="4.2" cy="4.8" r="0.45" />
      <circle cx="6.6" cy="4.8" r="0.45" />
    </g>
  </svg>
);

const FLAG_AU = (
  <svg className="cb-flag" viewBox="0 0 24 16" aria-hidden>
    <rect width="24" height="16" fill="#012169" rx="1" />
    <path stroke="#fff" strokeWidth="2.2" d="M0 0l8 8M8 0L0 8" />
    <path stroke="#e4002b" strokeWidth="1.2" d="M0 0l8 8M8 0L0 8" />
    <path stroke="#fff" strokeWidth="3" d="M-1 8h10" />
    <path stroke="#fff" strokeWidth="3" d="M4 3v10" />
    <path stroke="#e4002b" strokeWidth="1.8" d="M-1 8h10" />
    <path stroke="#e4002b" strokeWidth="1.8" d="M4 3v10" />
    <circle cx="17" cy="5" r="0.9" fill="#fff" />
    <circle cx="19.5" cy="7" r="0.9" fill="#fff" />
    <circle cx="17" cy="9.5" r="0.9" fill="#fff" />
    <circle cx="14.5" cy="7" r="0.9" fill="#fff" />
  </svg>
);

function Captured({
  pieces,
  side,
}: {
  pieces: string;
  side: 'left' | 'right';
}) {
  const chars = Array.from(pieces);
  return (
    <div className={`cb-captured cb-captured--${side}`}>
      {chars.map((ch, i) => (
        <span key={`${ch}-${i}`} className="cb-captured-piece">
          {ch}
        </span>
      ))}
    </div>
  );
}

export function GameHeader() {
  return (
    <header className="cb-header">
      <div className="cb-header-pattern" aria-hidden />
      <div className="cb-header-inner">
        <div className="cb-player cb-player--left">
          <div className="cb-player-row">
            <div className="cb-avatar" aria-hidden>
              TC
            </div>
            <div className="cb-player-meta">
              <div className="cb-player-name-row">
                {FLAG_US}
                <span className="cb-player-name">Toney Cooper</span>
              </div>
              <Captured pieces="♞♟♟" side="left" />
            </div>
          </div>
        </div>

        <div className="cb-clocks">
          <div className="cb-timer cb-timer--primary">00:45</div>
          <div className="cb-clocks-center">
            <div className="cb-clock-wall">10:20:30</div>
            <div className="cb-score">1:0</div>
          </div>
          <div className="cb-timer">00:00</div>
        </div>

        <div className="cb-player cb-player--right">
          <div className="cb-player-row cb-player-row--reverse">
            <div className="cb-avatar cb-avatar--b" aria-hidden>
              JW
            </div>
            <div className="cb-player-meta">
              <div className="cb-player-name-row cb-player-name-row--end">
                {FLAG_AU}
                <span className="cb-player-name">John wiki</span>
              </div>
              <Captured pieces="♘♙" side="right" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
