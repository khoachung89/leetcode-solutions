# 3229. Minimum Operations to Make Array Equal to Target

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation adds 1 to every element of a chosen subarray, or subtracts 1 from every element of it. Find the fewest operations that turn `nums` into `target`.

## Idea

Only the needed change `d[i] = target[i] - nums[i]` matters. Positive and negative parts never share an operation usefully, so treat runs of the same sign separately; inside such a run it is the classic "build heights with range increments" problem (like stacking layers of bricks). Walking left to right, an operation that already covers position `i - 1` can simply be extended to `i`, so new operations are needed only when `|d[i]|` rises above `|d[i-1]|`. When the sign flips (or the previous value is 0), nothing can be extended and all `|d[i]|` operations are new.

## Steps

1. Set `prev = 0`, `res = 0`.
2. For each index compute `d = target[i] - nums[i]`.
3. If `d` and `prev` have the same strict sign, add `max(0, |d| - |prev|)`; otherwise add `|d|`.
4. Set `prev = d` and continue; return `res` (64-bit).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
