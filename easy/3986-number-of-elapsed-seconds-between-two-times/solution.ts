export function secondsBetweenTimes(startTime: string, endTime: string): number {
  const seconds = (t: string): number => {
    const [h, m, s] = t.split(":").map(Number);
    return h * 3600 + m * 60 + s;
  };
  return seconds(endTime) - seconds(startTime);
}
