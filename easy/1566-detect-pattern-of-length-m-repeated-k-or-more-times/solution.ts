export function containsPattern(arr: number[], m: number, k: number): boolean {
  const need = m * (k - 1); // matches arr[i] == arr[i + m] needed in a row
  let run = 0;
  for (let i = 0; i + m < arr.length; i++) {
    if (arr[i] === arr[i + m]) {
      run++;
      if (run >= need) return true;
    } else {
      run = 0;
    }
  }
  return false;
}
