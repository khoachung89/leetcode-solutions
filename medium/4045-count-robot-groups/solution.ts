// exact times as [num, den] (den > 0); null means never
type Time = [number, number] | null;

function le(a: Time, b: Time): boolean {
  if (b === null) return true;
  if (a === null) return false;
  return BigInt(a[0]) * BigInt(b[1]) <= BigInt(b[0]) * BigInt(a[1]);
}

export function countGroups(position: number[], speed: number[], distance: number): number {
  const n = position.length;
  const absorbed: Time[] = new Array(n).fill(null); // time robot i joins the group ahead of it
  const stack: number[] = []; // alive-chain to the right: top is nearest, absorb times increase downwards
  for (let i = n - 1; i >= 0; i--) {
    const p = position[i];
    const v = speed[i];
    let start: Time = [0, 1];
    let hit: Time = null;
    while (stack.length) {
      const j = stack[stack.length - 1];
      const end = absorbed[j]; // j leads the group ahead during [start, end]
      const s = start as [number, number];
      const gap0 = position[j] - p - distance; // gap(t) - distance = gap0 + (speed[j] - v) * t
      if (BigInt(gap0) * BigInt(s[1]) + BigInt(speed[j] - v) * BigInt(s[0]) <= 0n) {
        hit = s;
      } else if (v > speed[j]) {
        const t: Time = [gap0, v - speed[j]];
        if (le(t, end)) hit = t;
      }
      if (hit !== null) {
        if (end !== null && le(end, hit)) stack.pop(); // j disappears at the same moment
        break;
      }
      stack.pop(); // j is gone before robot i reaches it
      start = end;
    }
    absorbed[i] = hit;
    if (hit === null) stack.length = 0; // robot i hides everyone further right
    stack.push(i);
  }
  return absorbed.filter((t) => t === null).length;
}
