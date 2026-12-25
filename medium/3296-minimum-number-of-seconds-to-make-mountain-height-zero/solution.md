# 3296. Minimum Number of Seconds to Make Mountain Height Zero

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several workers lower a mountain at the same time. For a worker with time `t`, lowering by `x` units takes `t · (1 + 2 + ... + x)` seconds. Find the least number of seconds after which the workers together can have lowered it by its full height.

## Idea

If the workers can finish within `T` seconds, they can also finish within any larger time, so the answer can be binary searched. For a fixed `T`, each worker independently does as much as possible: the largest `x` with `t · x(x+1)/2 ≤ T`, which is `x = floor((sqrt(8c + 1) - 1) / 2)` for `c = floor(T / t)`. Summing those `x` tells whether `T` is enough. An upper bound is the fastest worker doing everything alone: `min(t) · H(H+1)/2`.

## Steps

1. Search `T` in `[1, min(workerTimes) · H(H+1)/2]`.
2. For a candidate `T`, sum over workers the largest `x` with `x(x+1)/2 ≤ T / t` (integer square root, then adjust by one if floating point is off). Stop summing once the total reaches `H`.
3. If the total reaches `H`, move the upper end down to `T`; otherwise move the lower end above `T`.
4. Return the lower end (64-bit).

## Complexity

- **Time:** O(w · log(min(t) · H²)) for `w` workers.
- **Space:** O(1).
