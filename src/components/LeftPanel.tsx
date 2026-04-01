import { CommentaryList } from './CommentaryList';
import { MoveAnalysisChart } from './MoveAnalysisChart';

function BookIcon() {
  return (
    <svg className="cb-panel-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 5a2 2 0 012-2h5v16H6a2 2 0 01-2-2V5zM13 3h5a2 2 0 012 2v11a2 2 0 01-2 2h-5V3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg className="cb-panel-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="10" width="3" height="10" rx="0.5" fill="currentColor" />
      <rect x="9" y="6" width="3" height="14" rx="0.5" fill="currentColor" />
      <rect x="14" y="12" width="3" height="8" rx="0.5" fill="currentColor" />
      <rect x="19" y="8" width="3" height="12" rx="0.5" fill="currentColor" />
    </svg>
  );
}

export function LeftPanel() {
  return (
    <aside className="cb-col cb-col--left">
      <section className="cb-card cb-card--commentary">
        <div className="cb-card-head">
          <BookIcon />
          <h2 className="cb-card-title">Commentary</h2>
        </div>
        <CommentaryList />
      </section>

      <section className="cb-card cb-card--analysis">
        <div className="cb-card-head">
          <ChartIcon />
          <h2 className="cb-card-title">Real-time win rate (Reversi)</h2>
        </div>
        <MoveAnalysisChart />
      </section>
    </aside>
  );
}
