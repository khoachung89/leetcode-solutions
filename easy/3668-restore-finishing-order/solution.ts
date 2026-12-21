export function recoverOrder(order: number[], friends: number[]): number[] {
  const isFriend = new Set(friends);
  return order.filter((x) => isFriend.has(x));
}
