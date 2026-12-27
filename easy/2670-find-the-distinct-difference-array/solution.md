# 2670. Find the Distinct Difference Array

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-the-distinct-difference-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each index, compute the number of distinct values in the prefix ending there minus the number of distinct values in the suffix that starts right after it.

## Idea

Recomputing both sets for every index is quadratic. Instead precompute, from the right, how many distinct values each suffix holds; then sweep from the left with a growing set for the prefix. Each answer is a subtraction.

## Steps

1. Fill `suffix[i]` = distinct count of `nums[i..]` by scanning right to left with a set; `suffix[n] = 0`.
2. Scan left to right with another set; at index `i` the answer is `len(set) - suffix[i + 1]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the sets and the suffix array.
