export function generateKey(num1: number, num2: number, num3: number): number {
  let key = 0, place = 1;
  for (let i = 0; i < 4; i++) {
    // the four digits, from the ones place upwards
    key += Math.min(num1 % 10, num2 % 10, num3 % 10) * place;
    num1 = Math.floor(num1 / 10);
    num2 = Math.floor(num2 / 10);
    num3 = Math.floor(num3 / 10);
    place *= 10;
  }
  return key;
}
