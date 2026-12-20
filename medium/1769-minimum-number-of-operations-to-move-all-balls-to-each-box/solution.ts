export function minOperations(boxes: string): number[] {
  const n = boxes.length;
  const ans: number[] = new Array(n).fill(0);
  let balls = 0, cost = 0;
  for (let i = 0; i < n; i++) {
    ans[i] = cost;
    if (boxes[i] === "1") balls++;
    cost += balls;
  }
  balls = 0; cost = 0;
  for (let i = n - 1; i >= 0; i--) {
    ans[i] += cost;
    if (boxes[i] === "1") balls++;
    cost += balls;
  }
  return ans;
}
