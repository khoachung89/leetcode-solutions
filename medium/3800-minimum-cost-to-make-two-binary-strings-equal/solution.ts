export function minimumCost(
  s: string,
  t: string,
  flipCost: number,
  swapCost: number,
  crossCost: number,
): number {
  let a = 0; // s has 0 and t has 1
  let b = 0; // s has 1 and t has 0
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== t[i]) {
      if (s[i] === "0") a++;
      else b++;
    }
  }
  const mixed = Math.min(a, b); // one swap inside s fixes an a-b pair
  const rest = Math.abs(a - b); // same-type mismatches: cross one, then swap
  return (
    mixed * Math.min(2 * flipCost, swapCost) +
    Math.floor(rest / 2) * Math.min(2 * flipCost, swapCost + crossCost) +
    (rest % 2) * flipCost
  );
}
