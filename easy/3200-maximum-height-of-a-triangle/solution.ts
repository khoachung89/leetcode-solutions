export function maxHeightOfTriangle(red: number, blue: number): number {
  const build = (first: number, second: number): number => {
    const have = [first, second]; // balls for odd rows, balls for even rows
    let h = 0;
    while (have[h % 2] >= h + 1) {
      have[h % 2] -= h + 1;
      h++;
    }
    return h;
  };
  return Math.max(build(red, blue), build(blue, red));
}
