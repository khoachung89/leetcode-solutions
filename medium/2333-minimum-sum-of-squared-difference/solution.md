# 2333. Minimum Sum of Squared Difference

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-sum-of-squared-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two equal-length arrays are compared position by position, and the cost is the sum of the squared differences. You may change elements of the first array by ±1 up to `k1` times and of the second array up to `k2` times. Return the smallest cost you can reach.

## Idea

Every ±1 step, on either array, can shrink exactly one gap `d = |nums1[i] - nums2[i]|` by 1, so the budgets simply merge into `k = k1 + k2`. Lowering a gap from `d` to `d - 1` saves `2d - 1`, which is largest for the largest gap, so greedily always shrink the current largest gap. Doing that one step at a time is too slow (`k` can be 2 · 10^9), but its final state is easy to describe: all gaps above some level `x` are cut down to `x`, and a few gaps at `x` go one lower.

Find the smallest `x` whose cost `sum(max(0, d - x))` fits in `k` by binary search. The leftover budget `rem = k - cost(x)` lowers `rem` gaps from `x` to `x - 1`; there are always enough gaps at `x`, since otherwise `x - 1` would also fit. If the total of all gaps is at most `k`, the answer is 0.

## Steps

1. Compute the gaps and `k = k1 + k2`; if `sum(gaps) <= k`, return 0.
2. Binary search on `x` in `[0, max gap]` for the smallest `x` with `cost(x) <= k`.
3. `rem = k - cost(x)`.
4. Answer: `sum(min(d, x)^2) - rem · (2x - 1)`.

## Complexity

- **Time:** O(n log D), where D is the largest gap (at most 10^5).
- **Space:** O(n) for the gaps.

The result can reach about 10^15, so use 64-bit integers (`long` in C#; JavaScript numbers are exact up to 2^53).
