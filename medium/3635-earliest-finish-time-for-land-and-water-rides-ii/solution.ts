export function earliestFinishTime(
  landStartTime: number[],
  landDuration: number[],
  waterStartTime: number[],
  waterDuration: number[]
): number {
  // finish one kind first (earliest finish), then the best ride of the other kind
  const best = (fs: number[], fd: number[], ss: number[], sd: number[]): number => {
    let done = Infinity;
    for (let i = 0; i < fs.length; i++) done = Math.min(done, fs[i] + fd[i]);
    let res = Infinity;
    for (let j = 0; j < ss.length; j++) res = Math.min(res, Math.max(done, ss[j]) + sd[j]);
    return res;
  };
  return Math.min(
    best(landStartTime, landDuration, waterStartTime, waterDuration),
    best(waterStartTime, waterDuration, landStartTime, landDuration)
  );
}
