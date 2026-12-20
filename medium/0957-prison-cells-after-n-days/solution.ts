export function prisonAfterNDays(cells: number[], n: number): number[] {
  // Pack the 8 cells into one byte: bit i is cell i.
  let state = 0;
  for (let i = 0; i < 8; i++) state |= cells[i] << i;
  // Cell i becomes 1 when cells i-1 and i+1 are equal; the two ends become 0.
  const step = (s: number): number => ~((s << 1) ^ (s >> 1)) & 0x7e;
  const seen = new Map<number, number>(); // state -> days still left when we first saw it
  let skipped = false;
  while (n > 0) {
    if (!skipped && seen.has(state)) {
      n %= seen.get(state)! - n; // jump over whole cycles
      skipped = true;
      if (n === 0) break;
    }
    seen.set(state, n);
    state = step(state);
    n--;
  }
  const out: number[] = [];
  for (let i = 0; i < 8; i++) out.push((state >> i) & 1);
  return out;
}
