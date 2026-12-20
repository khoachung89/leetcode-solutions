export function distMoney(money: number, children: number): number {
  if (money < children) return -1;
  money -= children;
  let count = Math.min(Math.floor(money / 7), children);
  money -= count * 7;
  if (count === children && money > 0) count--;
  else if (count === children - 1 && money === 3) count--;
  return count;
}
