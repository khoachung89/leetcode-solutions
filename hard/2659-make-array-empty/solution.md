# 2659. Make Array Empty

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/make-array-empty/)

## What is asked

Distinct integers sit in a queue. In one step, if the front is the smallest remaining value it is removed; otherwise it moves to the back. Count the steps until the queue is empty.

## Idea

Elements leave in increasing order of value. Think of a pointer sweeping the circular array: it travels from the position of the current minimum to the position of the next one. If the next minimum lies to the right of the previous one (in original positions), the sweep reaches it without completing a lap. If it lies to the left, the sweep must wrap, which costs one step for every element still present. After removing `i` elements in sorted order, `n - i` remain, so each wrap at step `i` adds `n - i` rotations. Every element is also removed once, contributing `n` steps. Removed elements never cost anything because the sweep only counts elements still in the queue, and a wrap happens exactly when the positions decrease.

## Steps

1. Sort the indices by their value: `pos[0], pos[1], ...` is the removal order.
2. Start with `ops = n`.
3. For `i` from 1 to `n - 1`, if `pos[i] < pos[i - 1]`, add `n - i`.
4. Return `ops` (it can exceed 32 bits, so use a 64-bit type).

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the index array.
