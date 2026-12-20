export function squareIsWhite(coordinates: string): boolean {
  const file = coordinates.charCodeAt(0) - 97; // 'a'
  const rank = coordinates.charCodeAt(1) - 49; // '1'
  return (file + rank) % 2 === 1;
}
