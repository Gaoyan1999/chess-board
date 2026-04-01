import type { Piece, PieceType } from './boardModel';

const WHITE: Record<PieceType, string> = {
  K: '\u2654',
  Q: '\u2655',
  R: '\u2656',
  B: '\u2657',
  N: '\u2658',
  P: '\u2659',
};

const BLACK: Record<PieceType, string> = {
  K: '\u265a',
  Q: '\u265b',
  R: '\u265c',
  B: '\u265d',
  N: '\u265e',
  P: '\u265f',
};

export function pieceChar(p: Piece): string {
  return p.color === 'w' ? WHITE[p.type] : BLACK[p.type];
}
