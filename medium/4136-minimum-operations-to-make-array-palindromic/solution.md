# 4136. Minimum Operations to Make Array Palindromic

**Difficulty:** Medium · **Tags:** Array, Hash Table, Union Find · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation rewrites every copy of some value `x` as some value `y`. Find the fewest operations that turn the array into a palindrome.

## Idea

Mirrored positions `i` and `n - 1 - i` must end up equal, so their two values must end up equal. Think of values as nodes and each mirrored pair as an edge: every connected group of values has to collapse into a single value.

A group of `c` distinct values needs exactly `c - 1` replacements: each operation merges two current values into one, so it lowers the number of distinct values in the group by at most one, and `c - 1` merges (all into one chosen value) are enough.

The answer is therefore the number of successful unions when we union-find the mirrored pairs.

## Steps

1. Walk `i` from the left and `j` from the right while `i < j`.
2. Find the roots of `nums[i]` and `nums[j]` in a union-find keyed by value.
3. If the roots differ, join them and add one to the answer.

## Complexity

- **Time:** O(n α(n)) with path compression.
- **Space:** O(n) for the union-find map.
