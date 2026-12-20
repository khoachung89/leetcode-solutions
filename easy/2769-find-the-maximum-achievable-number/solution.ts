export function theMaximumAchievableX(num: number, t: number): number {
  // each operation moves x down by one and num up by one: the gap closes by 2
  return num + 2 * t;
}
