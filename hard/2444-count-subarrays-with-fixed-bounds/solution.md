# 2444. Count Subarrays With Fixed Bounds

**Difficulty:** Hard · **Tags:** Array, Queue, Sliding Window, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-fixed-bounds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays whose minimum is exactly `minK` and whose maximum is exactly `maxK`.

## Idea

Fix the right end `i` and ask which left ends `l` work. Three facts decide it:

- No element outside `[minK, maxK]` may be inside, so `l` must be after the latest such "bad" index.
- The subarray must contain a `minK` and a `maxK`, so `l` must be at or before the latest index of each.

So the valid left ends are exactly `bad + 1 .. min(lastMin, lastMax)`, which is `max(0, min(lastMin, lastMax) - bad)` choices. Tracking three indexes while scanning once gives the total; no window shrinking or queue is needed. When `minK == maxK`, the same element updates both indexes, which is still correct.

## Steps

1. Set `bad = lastMin = lastMax = -1` and `count = 0` (64-bit).
2. For each index `i` with value `x`:
   update `bad` if `x` is out of range, `lastMin` if `x == minK`, `lastMax` if `x == maxK`;
   add `max(0, min(lastMin, lastMax) - bad)` to `count`.
3. Return `count`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
