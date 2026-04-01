/** One half-move — who moved which piece from → to */
export interface CommentaryHalfMove {
  player: string;
  piece: string;
  from: string;
  to: string;
}

/** Paired full moves for the commentary panel (White / Black per row) */
export interface CommentaryFullMove {
  num: number;
  white: CommentaryHalfMove;
  black: CommentaryHalfMove;
}

export const commentaryMoves: readonly CommentaryFullMove[] = [
  {
    num: 1,
    white: {
      player: 'Toney',
      piece: 'Knight',
      from: 'g1',
      to: 'f3',
    },
    black: {
      player: 'John',
      piece: 'Pawn',
      from: 'd7',
      to: 'd5',
    },
  },
  {
    num: 2,
    white: {
      player: 'Toney',
      piece: 'Bishop',
      from: 'f1',
      to: 'g5',
    },
    black: {
      player: 'John',
      piece: 'Knight',
      from: 'g8',
      to: 'f6',
    },
  },
  {
    num: 3,
    white: {
      player: 'Toney',
      piece: 'Pawn',
      from: 'e2',
      to: 'e4',
    },
    black: {
      player: 'John',
      piece: 'Pawn',
      from: 'c7',
      to: 'c5',
    },
  },
];

export type MoveRank = 'best' | 'good' | 'alt' | 'alt2';

export interface BestMoveEntry {
  rank: MoveRank;
  label: string;
  detail: string;
  /** Estimated win-rate gain from playing this move, e.g. "+2.5%" */
  winRateDelta: string;
}

/** Suggested moves when it is White to play */
export const bestMovesWhite: readonly BestMoveEntry[] = [
  {
    rank: 'best',
    label: 'Best Move',
    detail: 'Knight g1 to f3',
    winRateDelta: '+2.5%',
  },
  {
    rank: 'good',
    label: 'Good Move',
    detail: 'Bishop f1 to c4',
    winRateDelta: '+2.1%',
  },
  {
    rank: 'alt',
    label: 'Alternative Move',
    detail: 'Bishop f1 to c4',
    winRateDelta: '+2.1%',
  },
  {
    rank: 'alt2',
    label: 'Alternative Move',
    detail: 'Queen d1 to e2',
    winRateDelta: '+0.8%',
  },
];

/** Suggested moves when it is Black to play */
export const bestMovesBlack: readonly BestMoveEntry[] = [
  {
    rank: 'best',
    label: 'Best Move',
    detail: 'Knight b8 to c6',
    winRateDelta: '+1.9%',
  },
  {
    rank: 'good',
    label: 'Good Move',
    detail: 'Pawn d5 to d4',
    winRateDelta: '+1.4%',
  },
  {
    rank: 'alt',
    label: 'Alternative Move',
    detail: 'Bishop c8 to g4',
    winRateDelta: '+1.2%',
  },
  {
    rank: 'alt2',
    label: 'Alternative Move',
    detail: 'Queen d8 to b6',
    winRateDelta: '+0.5%',
  },
];

export const chatMessages = {
  user: 'What was the idea behind the last move?',
  assistant:
    "The last move develops the knight toward the center and prepares castling. In this Sicilian structure it challenges Black's control of d5 and keeps tension in the center while improving piece activity.",
} as const;
