# 18. 4Sum

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/4sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find every distinct group of four values, taken from four different positions of an integer array, whose sum equals a given target. Each value-quadruple appears once in the answer.

## Idea

Extend the 3Sum pattern by one level. After sorting, fix the first value with one loop and the second with a nested loop; what remains is "find pairs in a sorted range that sum to `target - a - b`", which two pointers solve in linear time. Duplicates are skipped at each level by comparing with the previous value.

One trap: values can be as large as 10⁹ in magnitude, so a sum of four can overflow a 32-bit integer. Use a 64-bit sum (C#), or rely on Python's big integers / JavaScript's doubles, which are exact far beyond 4·10⁹.

## Steps

1. Sort the array.
2. For each `i` (skip it if `nums[i] == nums[i - 1]`):
   - For each `j > i` (skip it if `j > i + 1` and `nums[j] == nums[j - 1]`):
     - Set `lo = j + 1`, `hi = n - 1`.
     - While `lo < hi`: compare the four-value sum with `target`; move `lo` right if it is too small, `hi` left if too large.
     - On a match, record it, move both pointers, and skip copies of `nums[lo]`.
3. Return the result.

## Complexity

- **Time:** O(n³): two nested loops with a linear two-pointer scan inside.
- **Space:** O(1) extra besides the output (and whatever the sort uses).
