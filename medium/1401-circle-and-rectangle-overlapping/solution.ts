export function checkOverlap(
  radius: number, xCenter: number, yCenter: number,
  x1: number, y1: number, x2: number, y2: number,
): boolean {
  // The rectangle point closest to the centre: clamp each coordinate into the rectangle.
  const nx = Math.min(Math.max(xCenter, x1), x2);
  const ny = Math.min(Math.max(yCenter, y1), y2);
  const dx = nx - xCenter;
  const dy = ny - yCenter;
  return dx * dx + dy * dy <= radius * radius;
}
