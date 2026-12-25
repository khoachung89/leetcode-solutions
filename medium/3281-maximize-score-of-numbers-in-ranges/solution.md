# 3281. Maximize Score of Numbers in Ranges

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each `start[i]` defines the interval `[start[i], start[i] + d]` (all intervals have the same length `d`). Pick one integer from every interval so that the smallest absolute difference between any two picks is as large as possible, and return that difference.

## Idea

"Make the minimum as large as possible" suggests **binary search on the answer**: for a candidate gap `g`, can we pick numbers that are pairwise at least `g` apart? Since all intervals have the same length, sorting by start also sorts them by end, so we can pick in that order. Greedily put each pick as low as possible: `max(previous + g, start[i])`. Keeping picks low only leaves more room for later intervals, so if this greedy fails (`pick > start[i] + d`), nothing works. Feasibility is monotone in `g`, so binary search finds the largest feasible gap.

## Steps

1. Sort `start`.
2. Binary search `g` in `[0, (max + d - min) / (n - 1)]`.
3. Check `g`: `cur = start[0]`; for each next start `s`, `cur = max(cur + g, s)`; fail if `cur > s + d`.
4. Return the largest feasible `g` (use 64-bit arithmetic: values reach about `2 * 10^9`).

## Complexity

- **Time:** O(n log n + n log R), where R is the value range.
- **Space:** O(n) for the sorted copy.
