// A small binary heap; `before(a, b)` is true when a must come out before b.
class Heap {
  constructor(before) {
    this.a = [];
    this.before = before;
  }
  get size() {
    return this.a.length;
  }
  push(x) {
    const a = this.a;
    a.push(x);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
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

const FEED_SIZE = 10;

class Twitter {
  constructor() {
    this.time = 0; // global clock: a bigger stamp means a newer tweet
    this.tweets = new Map(); // user -> [[stamp, tweetId]], oldest first
    this.follows = new Map(); // follower -> Set of followees
  }

  /**
   * @param {number} userId
   * @param {number} tweetId
   * @return {void}
   */
  postTweet(userId, tweetId) {
    if (!this.tweets.has(userId)) this.tweets.set(userId, []);
    this.tweets.get(userId).push([this.time++, tweetId]);
  }

  /**
   * @param {number} userId
   * @return {number[]}
   */
  getNewsFeed(userId) {
    // Each source's tweet list is sorted by time, so do a k-way merge from the
    // newest end: a max-heap holds the newest not-yet-taken tweet of each source.
    const sources = new Set(this.follows.get(userId) || []);
    sources.add(userId);
    const heap = new Heap((x, y) => x.stamp > y.stamp);
    for (const u of sources) {
      const lst = this.tweets.get(u);
      if (lst && lst.length) {
        const i = lst.length - 1;
        heap.push({ stamp: lst[i][0], id: lst[i][1], u, i });
      }
    }
    const feed = [];
    while (heap.size && feed.length < FEED_SIZE) {
      const { id, u, i } = heap.pop();
      feed.push(id);
      if (i > 0) {
        const [stamp, tid] = this.tweets.get(u)[i - 1];
        heap.push({ stamp, id: tid, u, i: i - 1 });
      }
    }
    return feed;
  }

  /**
   * @param {number} followerId
   * @param {number} followeeId
   * @return {void}
   */
  follow(followerId, followeeId) {
    if (followerId === followeeId) return;
    if (!this.follows.has(followerId)) this.follows.set(followerId, new Set());
    this.follows.get(followerId).add(followeeId);
  }

  /**
   * @param {number} followerId
   * @param {number} followeeId
   * @return {void}
   */
  unfollow(followerId, followeeId) {
    const s = this.follows.get(followerId);
    if (s) s.delete(followeeId);
  }
}

module.exports = { Twitter };
