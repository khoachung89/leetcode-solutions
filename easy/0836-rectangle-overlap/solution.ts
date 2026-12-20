export function isRectangleOverlap(rec1: number[], rec2: number[]): boolean {
  // The overlap is a rectangle of positive width and positive height.
  const widthOk = Math.min(rec1[2], rec2[2]) > Math.max(rec1[0], rec2[0]);
  const heightOk = Math.min(rec1[3], rec2[3]) > Math.max(rec1[1], rec2[1]);
  return widthOk && heightOk;
}
