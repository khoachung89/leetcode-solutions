export function constructRectangle(area: number): number[] {
  let w = Math.floor(Math.sqrt(area)); // widest width that is not larger than the length
  while (area % w !== 0) w--;
  return [area / w, w];
}
