export function findNumbers(nums: number[]): number {
  let count = 0;
  for (let x of nums) {
    let digits = 0;
    while (x > 0) { // count digits by repeated division (x >= 1)
      x = Math.floor(x / 10);
      digits++;
    }
    if (digits % 2 === 0) count++;
  }
  return count;
}
