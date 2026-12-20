export function canSeePersonsCount(heights: number[]): number[] {
  const n = heights.length;
  const ans: number[] = new Array(n).fill(0);
  const stack: number[] = []; // heights to the right, strictly decreasing from bottom to top
  for (let i = n - 1; i >= 0; i--) {
    const h = heights[i];
    let seen = 0;
    while (stack.length && stack[stack.length - 1] < h) {
      stack.pop(); // shorter person: visible, and hidden for everyone further left
      seen++;
    }
    if (stack.length) seen++; // the first taller person is visible too
    ans[i] = seen;
    stack.push(h);
  }
  return ans;
}
