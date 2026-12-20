// A small binary heap; `before(a, b)` is true when a must come out before b.
class Heap<T> {
  private a: T[] = [];
  constructor(private before: (x: T, y: T) => boolean) {}
  get size(): number {
    return this.a.length;
  }
  push(x: T): void {
    const a = this.a;
    a.push(x);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): T {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && this.before(a[l], a[m])) m = l;
        if (r < a.length && this.before(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

interface Entry {
  stamp: number;
  id: number;
  u: number;
  i: number;
}

const FEED_SIZE = 10;

export class Twitter {
  private time = 0; // global clock: a bigger stamp means a newer tweet
  private tweets = new Map<number, Array<[number, number]>>(); // user -> [stamp, tweetId], oldest first
  private follows = new Map<number, Set<number>>(); // follower -> followees

  postTweet(userId: number, tweetId: number): void {
    if (!this.tweets.has(userId)) this.tweets.set(userId, []);
    this.tweets.get(userId)!.push([this.time++, tweetId]);
  }

  getNewsFeed(userId: number): number[] {
    // Each source's tweet list is sorted by time, so do a k-way merge from the
    // newest end: a max-heap holds the newest not-yet-taken tweet of each source.
    const sources = new Set(this.follows.get(userId) ?? []);
    sources.add(userId);
    const heap = new Heap<Entry>((x, y) => x.stamp > y.stamp);
    for (const u of sources) {
      const lst = this.tweets.get(u);
      if (lst && lst.length) {
        const i = lst.length - 1;
        heap.push({ stamp: lst[i][0], id: lst[i][1], u, i });
      }
    }
    const feed: number[] = [];
    while (heap.size && feed.length < FEED_SIZE) {
      const { id, u, i } = heap.pop();
      feed.push(id);
      if (i > 0) {
        const [stamp, tid] = this.tweets.get(u)![i - 1];
        heap.push({ stamp, id: tid, u, i: i - 1 });
      }
    }
    return feed;
  }

  follow(followerId: number, followeeId: number): void {
    if (followerId === followeeId) return;
    if (!this.follows.has(followerId)) this.follows.set(followerId, new Set());
    this.follows.get(followerId)!.add(followeeId);
  }

  unfollow(followerId: number, followeeId: number): void {
    this.follows.get(followerId)?.delete(followeeId);
  }
}
