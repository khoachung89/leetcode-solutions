# 1825. Finding MK Average

**Difficulty:** Hard · **Tags:** Design, Queue, Heap (Priority Queue), Data Stream, Ordered Set, Treap · [Problem on LeetCode](https://leetcode.com/problems/finding-mk-average/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a stream object with two parameters `m` and `k`. Numbers are added one at a time; on request, look at the last `m` numbers, throw away the `k` smallest and the `k` largest, and return the floor of the average of what remains, or `-1` while fewer than `m` numbers have arrived.

## Idea

Sorting the window on every query costs O(m log m), too slow for up to 1e5 calls. Notice that the sum of the middle part equals "sum of the `m - k` smallest" minus "sum of the `k` smallest". So all we need is a structure over the current window that answers "sum of the `t` smallest elements" quickly and supports insert and delete.

Values are small (at most 1e5), so index by value. Keep two Fenwick trees over the value range: one counts how many window elements have each value, the other stores their sum. Adding or removing an element is a point update. To get the sum of the `t` smallest, walk down the Fenwick tree with binary lifting: from the highest power of two downward, extend the prefix as long as it still holds fewer than `t` elements, collecting the sums on the way. The next value, `pos + 1`, is where the `t`-th element lives, so add the missing `t - taken` copies of it. This handles duplicates for free.

The window itself is a queue (a ring buffer of size `m` in JS/TS/C#, a deque in Python): when it grows past `m`, the oldest value leaves both the queue and the trees.

## Steps

1. Store `m`, `k`, the window queue, and Fenwick arrays `cnt` and `tot` of size `1e5 + 1`.
2. `addElement(num)`: push `num`, add `(+1, +num)` at index `num`; if the window now has more than `m` items, pop the oldest `x` and add `(-1, -x)` at index `x`.
3. `smallestSum(t)`: `pos = 0`; for `step` from the highest power of two down to 1, if `pos + step` is in range and `cnt[pos + step] < t`, move `pos` there, subtract that count from `t` and add that sum. Return the sum plus `t * (pos + 1)`.
4. `calculateMKAverage()`: return `-1` if fewer than `m` numbers arrived; otherwise `(smallestSum(m - k) - smallestSum(k)) // (m - 2k)`. Use 64-bit sums (up to 1e10).

## Complexity

- **Time:** O(log V) per call, with V = 1e5 the largest value.
- **Space:** O(V + m) for the two trees and the window.
