const SIZE = 1009; // a prime number of buckets spreads keys evenly

class MyHashMap {
  constructor() {
    // each bucket is a list of [key, value] pairs
    this.buckets = Array.from({ length: SIZE }, () => []);
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    const b = this.buckets[key % SIZE];
    for (const pair of b) {
      if (pair[0] === key) {
        pair[1] = value; // existing key: overwrite
        return;
      }
    }
    b.push([key, value]);
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    for (const [k, v] of this.buckets[key % SIZE]) if (k === key) return v;
    return -1;
  }

  /**
   * @param {number} key
   * @return {void}
   */
  remove(key) {
    const b = this.buckets[key % SIZE];
    for (let i = 0; i < b.length; i++) {
      if (b[i][0] === key) {
        b[i] = b[b.length - 1]; // order inside a bucket does not matter
        b.pop();
        return;
      }
    }
  }
}

module.exports = { MyHashMap };
