# 905. Sort Array By Parity

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-array-by-parity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder an array of non-negative integers so that all even values come first and all odd values after them. Any order inside each group is fine.

## Idea

This is a partition with a yes/no key, so no real sorting is needed. Keep a boundary `i`: everything before it is even. Scan with `j`; whenever `nums[j]` is even, swap it to position `i` and move the boundary. Odd values are pushed right by these swaps. It is the same partition step quicksort uses (Lomuto style).

## Steps

1. Set `i = 0`.
2. For each index `j`: if `nums[j]` is even, swap `nums[i]` and `nums[j]`, then `i += 1`.
3. Return `nums`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), the array is reordered in place.
