export type Glyph =
  | 't-piece' | 'l-piece' | 'j-piece' | 'square'
  | 'zigzag'  | 'z-piece' | 'long-bar' | 'cross';

export const SHAPES: Record<Glyph, string[]> = {
  't-piece':  ['0000', '1110', '0100', '0000'],
  'l-piece':  ['1000', '1000', '1100', '0000'],
  'j-piece':  ['0100', '0100', '1100', '0000'],
  'square':   ['0000', '0110', '0110', '0000'],
  'zigzag':   ['0110', '1100', '0000', '0000'],
  'z-piece':  ['1100', '0110', '0000', '0000'],
  'long-bar': ['1111', '0000', '0000', '0000'],
  'cross':    ['0100', '1110', '0100', '0000'],
};

export type Cell = { x: number; y: number };

export function cellsFor(glyph: Glyph): Cell[] {
  const cells: Cell[] = [];
  SHAPES[glyph].forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '1') cells.push({ x, y });
    }
  });
  return cells;
}
