import { FILES, INITIAL_PIECES, RANKS } from '../chess/boardModel';
import { pieceChar } from '../chess/pieceChars';

export function ChessBoard() {
  return (
    <div className="cb-board-wrap">
      <div className="cb-board-frame">
        <div className="cb-board-grid">
          {RANKS.map((rank) =>
            FILES.map((file) => {
              const sq = `${file}${rank}`;
              const isLight = (file.charCodeAt(0) - 97 + rank) % 2 === 0;
              const p = INITIAL_PIECES[sq];
              return (
                <div
                  key={sq}
                  className={`cb-square ${isLight ? 'cb-square--light' : 'cb-square--dark'}`}
                >
                  {p ? (
                    <span
                      className={
                        p.color === 'w'
                          ? 'cb-piece cb-piece--w'
                          : 'cb-piece cb-piece--b'
                      }
                      aria-hidden
                    >
                      {pieceChar(p)}
                    </span>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
