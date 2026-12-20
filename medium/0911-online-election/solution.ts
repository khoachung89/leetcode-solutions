export class TopVotedCandidate {
  private times: number[];
  private leaders: number[] = []; // leader right after each vote

  constructor(persons: number[], times: number[]) {
    this.times = times;
    const votes = new Map<number, number>();
    let leader = -1;
    for (const p of persons) {
      votes.set(p, (votes.get(p) ?? 0) + 1);
      if (leader === -1 || votes.get(p)! >= votes.get(leader)!) leader = p; // ties go to the latest vote
      this.leaders.push(leader);
    }
  }

  q(t: number): number {
    // last vote at or before t
    let lo = 0;
    let hi = this.times.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (this.times[mid] <= t) lo = mid;
      else hi = mid - 1;
    }
    return this.leaders[lo];
  }
}
