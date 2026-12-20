const MOD = 1000000007;

// (a * b) % MOD without leaving the exact range of doubles (a, b < 2^30).
function mulMod(a: number, b: number): number {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

export function waysToBuildRooms(prevRoom: number[]): number {
  const n = prevRoom.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let room = 1; room < n; room++) children[prevRoom[room]].push(room);
  const order: number[] = [0]; // BFS order: parents before children
  for (let i = 0; i < order.length; i++) for (const c of children[order[i]]) order.push(c);
  const size: number[] = new Array(n).fill(1);
  for (let i = n - 1; i > 0; i--) size[prevRoom[order[i]]] += size[order[i]];
  const inv: number[] = new Array(n + 1).fill(0);
  inv[1] = 1;
  for (let i = 2; i <= n; i++) inv[i] = (MOD - mulMod(Math.floor(MOD / i), inv[MOD % i])) % MOD;
  let answer = 1;
  for (let i = 2; i <= n; i++) answer = mulMod(answer, i);
  for (let i = 0; i < n; i++) answer = mulMod(answer, inv[size[i]]);
  return answer;
}
