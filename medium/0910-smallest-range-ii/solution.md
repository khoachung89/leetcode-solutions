# 910. Smallest Range II

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/smallest-range-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every number of an array must be changed by exactly `+k` or exactly `-k`. Choose the signs so that the difference between the largest and smallest resulting value is as small as possible, and return that difference.

## Idea

After sorting, there is an optimal choice in which some prefix goes up and the remaining suffix goes down. (If a larger value went up while a smaller one went down, swapping their signs never widens the range.) So we only need to try the `n - 1` split points, plus the case where all move the same way (range unchanged).

For a split after index `i` (with `a` sorted), the candidates for the new maximum are `a[i] + k` (top of the raised part) and `a[n-1] - k` (top of the lowered part); the new minimum is the smaller of `a[0] + k` and `a[i+1] - k`. Take the best range over all splits.

## Steps

1. Sort the array into `a`.
2. Start with `best = a[n-1] - a[0]`.
3. For each `i` in `0 .. n-2`: `hi = max(a[i] + k, a[n-1] - k)`, `lo = min(a[0] + k, a[i+1] - k)`, `best = min(best, hi - lo)`.
4. Return `best`.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy (O(log n) extra if sorting in place).
