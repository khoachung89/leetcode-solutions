export function maximumRequests(n: number, requests: number[][]): number {
  const m = requests.length;
  const balance: number[] = new Array(n).fill(0); // net change of employees per building
  let best = 0;

  const dfs = (i: number, taken: number): void => {
    if (taken + (m - i) <= best) return; // even taking every remaining request cannot beat best
    if (i === m) {
      if (balance.every((b) => b === 0)) best = taken;
      return;
    }
    const [from, to] = requests[i];
    balance[from]--;
    balance[to]++;
    dfs(i + 1, taken + 1); // take request i
    balance[from]++;
    balance[to]--;
    dfs(i + 1, taken); // skip request i
  };

  dfs(0, 0);
  return best;
}
