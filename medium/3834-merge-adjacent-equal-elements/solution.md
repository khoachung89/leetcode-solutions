# 3834. Merge Adjacent Equal Elements

**Difficulty:** Medium · **Tags:** Array, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/merge-adjacent-equal-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take the leftmost pair of equal neighbours and replace it with their sum, until no two neighbours are equal. Return the final array.

## Idea

Simulating literally rescans the array after every merge, O(n²). A stack does it in one pass.

Process the elements left to right and keep the finished prefix on a stack. The stack never holds two equal neighbours, so when a new value arrives, the only place a new equal pair can appear is between it and the top. That pair is the leftmost equal pair of the whole current array (everything to its left is pair-free), so merging it is exactly what the rules ask for. After a merge the doubled value may now equal the new top: keep merging while the top two are equal. When they differ, the prefix is pair-free again and the next element can come in.

Values can double many times: `10^5 · 2^16` already exceeds 32 bits, so the result uses 64-bit integers (`IList<long>` in C#).

## Steps

1. For each `x`, push it.
2. While the stack has two equal values on top, pop one and double the other.
3. Return the stack from bottom to top.

## Complexity

- **Time:** O(n): each merge removes one element, so there are at most `n - 1` merges.
- **Space:** O(n).
