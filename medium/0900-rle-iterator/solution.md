# 900. RLE Iterator

**Difficulty:** Medium · **Tags:** Array, Design, Counting, Iterator · [Problem on LeetCode](https://leetcode.com/problems/rle-iterator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sequence is given in run-length form: pairs `(count, value)` meaning `value` repeated `count` times. Build an iterator whose `next(n)` skips forward `n` elements and returns the last one skipped, or `-1` if the sequence runs out first.

## Idea

Counts can be up to 10^9, so expanding the sequence is out of the question. Keep a pointer to the current pair and treat its count as "elements left in this run". For `next(n)`, if the current run has at least `n` elements left, the answer lies inside it: subtract `n` and return its value. Otherwise the whole run is consumed: subtract its count from `n` and move to the next pair. Runs with count zero are skipped naturally. Each pair is passed over once in total across all calls.

## Steps

1. Store a copy of the encoding and a pointer `i = 0` (always at a count).
2. `next(n)`: while `i` is inside the array:
   - if `enc[i] >= n`, set `enc[i] -= n` and return `enc[i + 1]`;
   - else `n -= enc[i]` and `i += 2`.
3. If the loop ends, return `-1` (and every later call also returns `-1`).

## Complexity

- **Time:** O(m + q) over all calls, for m pairs and q calls (amortized O(1) per call).
- **Space:** O(m) for the copy of the encoding.
