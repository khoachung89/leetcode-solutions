# 3397. Maximum Number of Distinct Elements After Operations

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each element may be shifted once by any integer between `-k` and `k`. Maximise the number of distinct values in the result.

## Idea

Element `x` can land anywhere in the interval `[x - k, x + k]`. Process the elements in sorted order and give each the smallest value that is still free and inside its interval: `max(last + 1, x - k)`, where `last` is the last value handed out. Because the intervals are sorted by both ends, taking the smallest available value leaves the most room for the following elements (the standard exchange argument for interval scheduling). If even that value exceeds `x + k`, the element can only duplicate an existing value, so it adds nothing.

## Steps

1. Sort `nums`.
2. `last = -infinity`, `count = 0`.
3. For each `x`: `cand = max(last + 1, x - k)`; if `cand <= x + k`, count it and set `last = cand`.
4. Return `count`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copy.

Values reach `2 · 10^9`, so C# uses `long`.
