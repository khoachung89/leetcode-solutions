/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function (nums) {
  const a = [...nums];
  const buf = new Array(a.length); // one shared scratch buffer for every merge
  const sort = (lo, hi) => { // sorts a[lo..hi)
    if (hi - lo <= 1) return;
    const mid = (lo + hi) >> 1;
    sort(lo, mid);
    sort(mid, hi);
    let i = lo;
    let j = mid;
    let k = lo;
    while (i < mid && j < hi) buf[k++] = a[i] <= a[j] ? a[i++] : a[j++]; // <= keeps it stable
    while (i < mid) buf[k++] = a[i++];
    while (j < hi) buf[k++] = a[j++];
    for (let t = lo; t < hi; t++) a[t] = buf[t];
  };
  sort(0, a.length);
  return a;
};

module.exports = { sortArray };
