# 3432. Count Partitions with Even Sum Difference

**Difficulty:** Easy · **Tags:** Array, Math, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-partitions-with-even-sum-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array at one of its `n - 1` inner positions into a non-empty left part and a non-empty right part. Count the cuts for which the difference of the two part sums is even.

## Idea

With `L` the left sum and `T` the total, the difference is `L - (T - L) = 2L - T`. The term `2L` is always even, so the parity of the difference is the parity of `T`, the same for every cut. Either all `n - 1` cuts work (even total) or none does (odd total).

## Steps

1. Compute the total sum.
2. Return `n - 1` if it is even, else `0`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
