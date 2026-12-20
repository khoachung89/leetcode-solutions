const CHUNK = { minute: 60, hour: 3600, day: 86400 };

// First index whose time is >= x (or > x when strict).
function bound(a, x, strict) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x || (strict && a[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

class TweetCounts {
  constructor() {
    this.times = new Map(); // tweet name -> sorted list of times
  }

  /**
   * @param {string} tweetName
   * @param {number} time
   * @return {void}
   */
  recordTweet(tweetName, time) {
    if (!this.times.has(tweetName)) this.times.set(tweetName, []);
    const list = this.times.get(tweetName);
    list.splice(bound(list, time, true), 0, time);
  }

  /**
   * @param {string} freq
   * @param {string} tweetName
   * @param {number} startTime
   * @param {number} endTime
   * @return {number[]}
   */
  getTweetCountsPerFrequency(freq, tweetName, startTime, endTime) {
    const size = CHUNK[freq];
    const counts = new Array(Math.floor((endTime - startTime) / size) + 1).fill(0);
    const list = this.times.get(tweetName) || [];
    // Binary search jumps straight to the tweets inside [startTime, endTime].
    const hi = bound(list, endTime, true);
    for (let i = bound(list, startTime, false); i < hi; i++) {
      counts[Math.floor((list[i] - startTime) / size)]++;
    }
    return counts;
  }
}

module.exports = { TweetCounts };
