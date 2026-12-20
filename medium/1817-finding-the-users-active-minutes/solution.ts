export function findingUsersActiveMinutes(logs: number[][], k: number): number[] {
  const minutes = new Map<number, Set<number>>(); // user id -> set of distinct minutes
  for (const [user, t] of logs) {
    let s = minutes.get(user);
    if (!s) {
      s = new Set<number>();
      minutes.set(user, s);
    }
    s.add(t);
  }
  const answer: number[] = new Array(k).fill(0);
  for (const s of minutes.values()) answer[s.size - 1]++;
  return answer;
}
