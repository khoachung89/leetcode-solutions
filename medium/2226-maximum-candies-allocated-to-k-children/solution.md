# 2226. Maximum Candies Allocated to K Children

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-candies-allocated-to-k-children/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are piles of candies. A pile may be split into smaller piles but piles may not be merged. Every one of `k` children must get one pile of the same size; find the largest such size (0 if it cannot be done).

## Idea

For a candidate size `x`, a pile of `c` candies yields `c / x` portions (integer division), so `x` is achievable exactly when the sum of `c / x` reaches `k`. That count only drops as `x` grows, so the feasible sizes form a prefix `0..answer`. Binary search for the last feasible size in `[0, max(candies)]`.

## Steps

1. `lo = 0` (always feasible), `hi = max(candies)`.
2. While `lo < hi`: `mid = (lo + hi + 1) / 2`. If the portions at size `mid` reach `k`, set `lo = mid`, else `hi = mid - 1`.
3. Return `lo`.

Count portions in a 64-bit integer (or stop as soon as the count reaches `k`), since `k` can be as large as 10^12.

## Complexity

- **Time:** O(n log M), with `M` the largest pile.
- **Space:** O(1).
