# 4. Median of Two Sorted Arrays

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer · [Problem on LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two arrays that are each sorted, find the median of all their numbers taken together, in logarithmic time rather than by merging.

## Idea

The median splits the combined numbers into a left half and a right half where every left value is `<=` every right value. Such a split takes some prefix of `a` (say `i` items) and some prefix of `b` (`j` items) with `i + j` fixed at half the total. Once `i` is chosen, `j` is determined, so we only need to find the right `i`, and we can binary search for it.

A split is correct when the largest left item of each array is no bigger than the smallest right item of the other: `a[i-1] <= b[j]` and `b[j-1] <= a[i]`. If `a[i-1] > b[j]`, we took too many from `a`; otherwise too few.

## Steps

1. Make `a` the shorter array (length `m`), `b` the longer (length `n`). Let `half = (m + n + 1) // 2`.
2. Binary search `i` in `[0, m]`; set `j = half - i`.
3. Read the four border values, using `-inf` / `+inf` when a side is empty.
4. If the split is valid:
   - odd total: the median is `max(aLeft, bLeft)`;
   - even total: the median is `(max(aLeft, bLeft) + min(aRight, bRight)) / 2`.
5. If `aLeft > bRight` move `hi = i - 1`, else move `lo = i + 1`.

Searching over the shorter array guarantees `j` stays inside `[0, n]`.

## Complexity

- **Time:** O(log(min(m, n))).
- **Space:** O(1).
