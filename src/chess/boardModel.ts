export type PieceColor = 'w' | 'b';
export type PieceType = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P';

export interface Piece {
  color: PieceColor;
  type: PieceType;
}

/** Mid-game position (white bottom), aligned with commentary / best-move copy */
export const INITIAL_PIECES: Record<string, Piece> = {
  a8: { color: 'b', type: 'R' },
  d8: { color: 'b', type: 'Q' },
  f8: { color: 'b', type: 'R' },
  g8: { color: 'b', type: 'K' },
  a7: { color: 'b', type: 'P' },
  b7: { color: 'b', type: 'P' },
  e7: { color: 'b', type: 'P' },
  f7: { color: 'b', type: 'P' },
  g7: { color: 'b', type: 'P' },
  h7: { color: 'b', type: 'P' },
  c6: { color: 'b', type: 'N' },
  f6: { color: 'b', type: 'N' },
  d5: { color: 'b', type: 'P' },
  d4: { color: 'w', type: 'P' },
  h4: { color: 'w', type: 'B' },
  f3: { color: 'w', type: 'N' },
  a2: { color: 'w', type: 'P' },
  b2: { color: 'w', type: 'P' },
  c2: { color: 'w', type: 'P' },
  f2: { color: 'w', type: 'P' },
  g2: { color: 'w', type: 'P' },
  h2: { color: 'w', type: 'P' },
  a1: { color: 'w', type: 'R' },
  c1: { color: 'w', type: 'B' },
  d1: { color: 'w', type: 'Q' },
  f1: { color: 'w', type: 'R' },
  g1: { color: 'w', type: 'K' },
};

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export const RANKS = [8, 7, 6, 5, 4, 3, 2, 1] as const;
