export function countOperations(num1: number, num2: number): number {
  let ops = 0;
  while (num1 !== 0 && num2 !== 0) {
    if (num1 < num2) [num1, num2] = [num2, num1];
    // num1 >= num2: all the repeated subtractions of num2 happen at once.
    ops += Math.floor(num1 / num2);
    num1 %= num2;
  }
  return ops;
}
