# 3501. Maximize Active Section with Trade II

**Difficulty:** Hard · **Tags:** Array, String, Binary Search, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/maximize-active-section-with-trade-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same trade as in part I (erase a `'1'` block surrounded by `'0'`s, then fill a `'0'` block surrounded by `'1'`s), but now many queries `[l, r]` each restrict the trade to the substring `s[l..r]`, treated as if a `'1'` stood just outside both of its ends. For each query, report the number of `'1'`s in the whole string after the best trade inside that window.

## Idea

From part I, the best trade on a string gains the largest sum of two **consecutive zero runs**, and gains nothing when there are fewer than two. Inside a window, the zero runs are the runs of the whole string that overlap `[l, r]`, except that the first and the last one may be cut by the window's edges.

So precompute the zero runs of `s` (start, end, length) once, plus `pair[i] = len[i] + len[i + 1]` with a sparse table for range maximum. For a query:

- Binary search `a`, the first run that ends at or after `l`, and `b`, the last run that starts at or before `r`.
- If `b - a < 1` the window holds at most one zero run: the gain is 0.
- Clip the two boundary runs: `lenA = end[a] - max(start[a], l) + 1`, `lenB = min(end[b], r) - start[b] + 1`.
- If `b = a + 1` the only pair is `lenA + lenB`. Otherwise the best pair is the maximum of `lenA + len[a+1]`, `len[b-1] + lenB`, and the untouched inner pairs `pair[a+1 .. b-2]` from the sparse table.

The answer is the number of `'1'`s in the whole string plus that gain.

## Steps

1. Scan `s` for zero runs and count the `'1'`s.
2. Build `pair` and its sparse table.
3. Per query: two binary searches, clip the boundary runs, combine the three candidates.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n log n) for the sparse table.
