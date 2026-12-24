# 3449. Maximize the Minimum Game Score

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-minimum-game-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A marker starts just left of index 0; every move shifts it one step left or right (the first move lands on index 0, and it may never leave the array) and adds `points[i]` to the score of the index it lands on. With at most `m` moves, maximise the smallest score over all indices.

## Idea

"Maximise the minimum" suggests binary search on the answer `X`: can every index reach score `X`? Index `i` then needs `ceil(X / points[i])` visits. Check greedily from left to right. We arrive at `i` once; if it still needs `k` visits in total (after the visits it already received), bounce `k - 1` times between `i` and `i + 1` (`i -> i+1 -> i`), which costs `2k - 1` moves including the arrival and also gives `i + 1` a head start of `k - 1` visits. Every index must be stepped on to go further, so at least 1 visit is paid even when nothing is needed, except at the last index, which we can skip if the bouncing already satisfied it. Fixing the leftmost deficit as late as possible with the next index is never worse, which makes the greedy count minimal; feasibility is monotone in `X`.

## Steps

1. Binary search `X` in `[0, ceil(m / 2) · min(points)]`.
2. `check(X)`: walk the indices with a `carry` of visits; `need = ceil(X / p) - carry`; skip the last index if `need <= 0`; else `need = max(need, 1)`, spend `2·need - 1` moves, `carry = need - 1`; fail if moves run out.
3. Return the largest feasible `X`.

## Complexity

- **Time:** O(n log(m · max(points))).
- **Space:** O(1).

Scores reach about 5 · 10^14, so C# uses `long` (and returns `long`, as on LeetCode).
