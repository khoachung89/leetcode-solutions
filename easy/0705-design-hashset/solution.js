const SIZE = 1009; // a prime number of buckets spreads keys evenly

class MyHashSet {
  constructor() {
    this.buckets = Array.from({ length: SIZE }, () => []);
  }

  bucket(key) {
    return this.buckets[key % SIZE];
  }

  /**
   * @param {number} key
   * @return {void}
   */
  add(key) {
    const b = this.bucket(key);
    if (!b.includes(key)) b.push(key);
  }

  /**
   * @param {number} key
   * @return {void}
   */
  remove(key) {
    const b = this.bucket(key);
    const i = b.indexOf(key);
    if (i >= 0) {
      b[i] = b[b.length - 1]; // order inside a bucket does not matter: swap with the last and pop
      b.pop();
    }
  }

  /**
   * @param {number} key
   * @return {boolean}
   */
  contains(key) {
    return this.bucket(key).includes(key);
  }
}

module.exports = { MyHashSet };
