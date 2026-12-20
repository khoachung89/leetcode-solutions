function bits(x: number): number {
  let c = 0;
  while (x) {
    c += x & 1;
    x >>= 1;
  }
  return c;
}

export function readBinaryWatch(turnedOn: number): string[] {
  const result: string[] = [];
  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      if (bits(h) + bits(m) === turnedOn) {
        result.push(`${h}:${m < 10 ? "0" : ""}${m}`);
      }
    }
  }
  return result;
}
