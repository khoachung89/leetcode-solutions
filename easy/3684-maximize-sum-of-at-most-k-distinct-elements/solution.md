# 3684. Maximize Sum of At Most K Distinct Elements

**Difficulty:** Easy · **Tags:** Array, Hash Table, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose at most `k` entries with pairwise different values so that their sum is as large as possible, and return the chosen values in strictly decreasing order.

## Idea

Every value is positive, so adding another distinct value always increases the sum: we should take as many as allowed, and the best ones are the largest distinct values. Remove duplicates, sort from large to small, keep the first `k` (or all of them if there are fewer).

## Steps

1. Put the values in a set to drop duplicates.
2. Sort the distinct values in descending order.
3. Return the first `min(k, count)` of them.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n).
