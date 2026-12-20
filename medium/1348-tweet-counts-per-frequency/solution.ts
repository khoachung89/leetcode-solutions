const CHUNK: Record<string, number> = { minute: 60, hour: 3600, day: 86400 };

// First index whose time is >= x (or > x when strict).
function bound(a: number[], x: number, strict: boolean): number {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x || (strict && a[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export class TweetCounts {
  private times = new Map<string, number[]>(); // tweet name -> sorted list of times

  recordTweet(tweetName: string, time: number): void {
    if (!this.times.has(tweetName)) this.times.set(tweetName, []);
    const list = this.times.get(tweetName)!;
    list.splice(bound(list, time, true), 0, time);
  }

  getTweetCountsPerFrequency(freq: string, tweetName: string, startTime: number, endTime: number): number[] {
    const size = CHUNK[freq];
    const counts: number[] = new Array(Math.floor((endTime - startTime) / size) + 1).fill(0);
    const list = this.times.get(tweetName) ?? [];
    // Binary search jumps straight to the tweets inside [startTime, endTime].
    const hi = bound(list, endTime, true);
    for (let i = bound(list, startTime, false); i < hi; i++) {
      counts[Math.floor((list[i] - startTime) / size)]++;
    }
    return counts;
  }
}
