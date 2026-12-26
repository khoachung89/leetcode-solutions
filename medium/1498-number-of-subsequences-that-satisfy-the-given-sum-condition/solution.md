# 1498. Number of Subsequences That Satisfy the Given Sum Condition

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty subsequences whose smallest and largest elements add up to at most `target`, modulo `10^9 + 7`.

## Idea

A subsequence's min and max do not depend on the order of the elements, so we may sort. Then fix the minimum at index `left`. The allowed partners are all indexes up to the largest `right` with `nums[left] + nums[right] <= target`; every subset of the `right - left` elements after `left` (up to `right`) can be added, giving `2^(right - left)` subsequences whose minimum is `nums[left]`.

As `left` grows, the largest valid `right` can only shrink, so the two pointers move toward each other and each moves at most `n` times.

## Steps

1. Sort the array and precompute `pow2[i] = 2^i mod 10^9+7`.
2. Set `left = 0`, `right = n - 1`.
3. While `left <= right`: if `nums[left] + nums[right] <= target`, add `pow2[right - left]` and move `left` right; otherwise move `right` left.
4. Return the sum modulo `10^9 + 7`.

## Complexity

- **Time:** O(n log n) for the sort; the two-pointer pass is O(n).
- **Space:** O(n) for the powers of two (and the sorted copy in JS, TS and C#).
