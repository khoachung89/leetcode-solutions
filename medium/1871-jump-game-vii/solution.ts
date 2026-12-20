export function canReach(s: string, minJump: number, maxJump: number): boolean {
  const n = s.length;
  const reach: boolean[] = new Array(n).fill(false);
  reach[0] = true;
  let window = 0; // reachable indexes in [i - maxJump, i - minJump]
  for (let i = 1; i < n; i++) {
    if (i - minJump >= 0 && reach[i - minJump]) window++; // enters the window
    if (i - maxJump - 1 >= 0 && reach[i - maxJump - 1]) window--; // leaves it
    reach[i] = s[i] === "0" && window > 0;
  }
  return reach[n - 1];
}
