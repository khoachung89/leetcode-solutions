export function checkTwoChessboards(coordinate1: string, coordinate2: string): boolean {
  // a square's color is the parity of (column + row)
  const parity = (c: string): number => (c.charCodeAt(0) - 97 + c.charCodeAt(1) - 49) % 2;
  return parity(coordinate1) === parity(coordinate2);
}
