# 3824. Minimum K to Reduce Array Within Limit

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

With a step size `k`, bringing a positive value `x` down to zero or below takes `ceil(x / k)` subtractions. Find the smallest `k` for which the total number of subtractions over the array is at most `k²`.

## Idea

Let `ops(k) = sum(ceil(x / k))`. As `k` grows, `ops(k)` can only shrink while `k²` only grows, so the condition `ops(k) <= k²` is false for small `k` and stays true from some point on. That is the shape binary search on the answer needs.

An upper bound: at `k = 10^5` every element needs exactly one step, so `ops = n <= 10^5 <= k²`. Each check is one pass over the array.

`ops(1)` can reach `10^10`, so use 64-bit sums.

## Steps

1. `lo = 1`, `hi = 100000`.
2. While `lo < hi`: `mid = (lo + hi) / 2`; if `ops(mid) <= mid²`, set `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

## Complexity

- **Time:** O(n log M) with `M = 10^5`.
- **Space:** O(1).
