# 768. Max Chunks To Make Sorted II

**Difficulty:** Hard · **Tags:** Array, Stack, Greedy, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/max-chunks-to-make-sorted-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split an array (values may repeat) into the largest number of consecutive chunks such that sorting each chunk on its own and joining them gives the fully sorted array.

## Idea

A cut after a chunk is valid when everything to its left is at most everything to its right. Keep a stack with the maximum of each chunk built so far; the stack is non-decreasing. A new value `x` that is at least the top can start its own chunk. A smaller `x` must belong to the same chunk as every earlier chunk whose maximum is larger than `x`, so pop them all and push back one merged chunk whose maximum is the old top (the largest of them). At the end, the number of chunks is the size of the stack.

## Steps

1. For each `x`: if the stack is empty or `x >= top`, push `x`.
2. Otherwise pop the top into `best`, keep popping while the top is greater than `x`, then push `best`.
3. Return the stack size.

## Complexity

- **Time:** O(n): every value is pushed and popped at most once.
- **Space:** O(n) for the stack.
