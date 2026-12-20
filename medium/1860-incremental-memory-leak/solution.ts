export function memLeak(memory1: number, memory2: number): number[] {
  let i = 1;
  while (true) {
    if (memory1 >= memory2) { // ties go to the first stick
      if (memory1 < i) break;
      memory1 -= i;
    } else {
      if (memory2 < i) break;
      memory2 -= i;
    }
    i++;
  }
  return [i, memory1, memory2];
}
