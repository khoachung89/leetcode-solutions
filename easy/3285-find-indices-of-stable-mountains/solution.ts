export function stableMountains(height: number[], threshold: number): number[] {
  // mountain i is stable when the one just before it is above the threshold
  const result: number[] = [];
  for (let i = 1; i < height.length; i++) {
    if (height[i - 1] > threshold) result.push(i);
  }
  return result;
}
