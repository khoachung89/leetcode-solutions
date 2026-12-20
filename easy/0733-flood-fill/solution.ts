export function floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {
  const start = image[sr][sc];
  if (start === color) return image; // nothing to change (and avoids looping forever)
  const rows = image.length;
  const cols = image[0].length;
  image[sr][sc] = color;
  const stack: Array<[number, number]> = [[sr, sc]];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (stack.length) {
    const [r, c] = stack.pop()!;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && image[nr][nc] === start) {
        image[nr][nc] = color;
        stack.push([nr, nc]);
      }
    }
  }
  return image;
}
