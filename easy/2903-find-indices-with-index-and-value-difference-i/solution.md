# 2903. Find Indices With Index and Value Difference I

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find two indexes (they may be the same one when the required index gap is 0) that are at least `indexDifference` apart and whose values differ by at least `valueDifference`. Return any such pair, or `[-1, -1]` when there is none.

## Idea

With at most 100 numbers, checking every pair would already pass. The linear sweep below is no harder to write and also solves part II, so we use it here too.

Fix the later index `j`. Every allowed partner `i` lies in the prefix `0..j - indexDifference`, and that prefix only grows by one element as `j` moves right. Among all partners, the one that makes `|nums[i] - nums[j]|` largest is either the prefix's smallest value or its largest value. So keep the indexes of the prefix minimum and maximum while `j` sweeps, and test just those two against `nums[j]`. Any valid pair `(i, j)` with `i > j` is the same pair read the other way, so looking only at partners on the left loses nothing.

## Steps

1. Start with `lo = hi = 0`.
2. For `j` from `indexDifference` to the end: let `i = j - indexDifference` join the prefix and update `lo` / `hi` if `nums[i]` is a new minimum / maximum.
3. If `nums[j] - nums[lo] >= valueDifference`, return `[lo, j]`; if `nums[hi] - nums[j] >= valueDifference`, return `[hi, j]`.
4. After the loop return `[-1, -1]`.

## Complexity

- **Time:** O(n), one sweep.
- **Space:** O(1).
