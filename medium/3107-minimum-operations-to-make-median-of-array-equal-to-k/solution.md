# 3107. Minimum Operations to Make Median of Array Equal to K

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-median-of-array-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation adds or subtracts 1 from one element. Find the fewest operations that make the median equal to `k`, where the median of an even-length array is the larger of its two middle values (index `n / 2` after sorting).

## Idea

Sort the array and look at the median `a[m]`, `m = n / 2`. If `a[m] > k`, it must be lowered to `k`. Lowering it below its left neighbours would change its rank, so every element on the left that is also above `k` must come down to `k` as well; elements already at most `k` can stay. Symmetrically, if `a[m] < k`, raise it and every element on its right that is still below `k`. No other element needs to change, and each change is the minimum possible, so the total is optimal.

## Steps

1. Sort a copy of `nums`; let `m = n / 2`.
2. If `a[m] > k`: walk left from `m` while `a[i] > k`, adding `a[i] - k`.
3. Otherwise: walk right from `m` while `a[i] < k`, adding `k - a[i]`.
4. Return the sum (it can exceed 32 bits, so use a 64-bit integer).

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.
