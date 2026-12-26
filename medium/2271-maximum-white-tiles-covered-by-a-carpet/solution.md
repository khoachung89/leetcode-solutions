# 2271. Maximum White Tiles Covered by a Carpet

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

White tiles form disjoint closed ranges on a number line. A carpet of a fixed length may be placed anywhere; return the most white cells it can cover.

## Idea

Some optimal placement starts exactly at the left end of a white range: if the carpet starts inside a gap, shifting it right until it reaches the next range never loses white cells (it gives up gap cells on the left and gains cells on the right). If it starts in the middle of a range, shifting left to that range's start loses nothing either. So only `n` starting points matter.

Sort the ranges. For the start at range `i`, the carpet ends at `last = start_i + len - 1`. Ranges `i..j-1` lie wholly inside it; range `j` may be cut, contributing `max(0, last - start_j + 1)`. When the start moves to range `i + 1`, `last` only grows, so `j` only moves right: a classic two-pointer window with a running sum of fully covered lengths.

## Steps

1. Sort the ranges by start.
2. For each `i`: compute `last`; while range `j` ends at or before `last`, add its length to `covered` and advance `j`.
3. Candidate = `covered` plus the partial overlap with range `j` (if any). Track the maximum; stop early if it reaches the carpet length.
4. Remove range `i` from `covered` (or, if `j == i`, set `j = i + 1`).

## Complexity

- **Time:** O(n log n) for sorting; the window itself is O(n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
