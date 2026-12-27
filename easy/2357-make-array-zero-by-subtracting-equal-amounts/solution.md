# 2357. Make Array Zero by Subtracting Equal Amounts

**Difficulty:** Easy · **Tags:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks an amount no larger than the smallest positive entry and subtracts it from every positive entry. Find the fewest operations that turn every entry into 0.

## Idea

The best amount is always the current smallest positive value: anything smaller leaves that value positive and wastes an operation. Subtracting it zeroes every copy of that value and lowers all larger values by the same amount, so the larger values stay distinct from each other. Each operation therefore removes exactly one distinct positive value, and the answer is the number of distinct positive values in the array.

## Steps

1. Put every positive entry into a set.
2. Return the size of the set.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
