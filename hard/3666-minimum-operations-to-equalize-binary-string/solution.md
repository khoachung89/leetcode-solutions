# 3666. Minimum Operations to Equalize Binary String

**Difficulty:** Hard · **Tags:** Math, String, Breadth-First Search, Union-Find, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation flips exactly `k` different positions of a binary string. Return the fewest operations that turn every character into `'1'`, or -1 if it cannot be done.

## Idea

Do not track states; count flips. With `m` operations there are `m * k` flips in total. Every `'0'` (say there are `z`) must be flipped an odd number of times, every `'1'` an even number of times, and no position more than `m` times (it can be chosen at most once per operation). Conversely, any per-position counts with those properties that sum to `m * k` can be scheduled into `m` operations of `k` distinct positions each (deal the flips round-robin across the operations).

So `m` works exactly when:
1. `m * k >= z` (each zero needs at least one flip),
2. `m * k - z` is even (the extra flips come in pairs),
3. `m * k` is at most the largest allowed total: with `m` odd a zero can take `m` flips and a one `m - 1`; with `m` even a zero can take `m - 1` and a one `m`.

Try `m = 1, 2, ...`; if some `m` works, one at most `n + 2` does, because for `m >= n` condition 3 always holds (when `k < n`) and parity can be fixed by one or two extra steps.

## Steps

1. If there are no zeros, return 0.
2. For `m` from 1 to `n + 2`, return the first `m` meeting the three conditions.
3. Return -1.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
