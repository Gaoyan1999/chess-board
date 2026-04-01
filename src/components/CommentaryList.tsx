import type { CommentaryHalfMove } from '../chess/mockCopy';
import { commentaryMoves } from '../chess/mockCopy';

function CommentaryCell({
  half,
  side,
}: {
  half: CommentaryHalfMove;
  side: 'w' | 'b';
}) {
  const label = `${half.player} moved ${half.piece} from ${half.from} to ${half.to}`;
  return (
    <div
      className={`cb-commentary-cell cb-commentary-cell--${side}`}
      aria-label={label}
    >
      <span className="cb-commentary-player">{half.player}</span>
      <span className="cb-commentary-piece">{half.piece}</span>
      <span className="cb-commentary-route">
        <span className="cb-commentary-sq">{half.from}</span>
        <span className="cb-commentary-arrow" aria-hidden>
          →
        </span>
        <span className="cb-commentary-sq">{half.to}</span>
      </span>
    </div>
  );
}

export function CommentaryList() {
  return (
    <div className="cb-commentary-body">
      <div className="cb-commentary-legend" aria-hidden>
        <span className="cb-commentary-legend-item cb-commentary-legend-item--w">
          <span className="cb-commentary-dot" /> White
        </span>
        <span className="cb-commentary-legend-item cb-commentary-legend-item--b">
          <span className="cb-commentary-dot" /> Black
        </span>
      </div>
      <ul className="cb-commentary-moves" role="list">
        {commentaryMoves.map((m) => (
          <li key={m.num} className="cb-commentary-move">
            <span className="cb-commentary-num">{m.num}.</span>
            <CommentaryCell half={m.white} side="w" />
            <CommentaryCell half={m.black} side="b" />
          </li>
        ))}
      </ul>
    </div>
  );
}
