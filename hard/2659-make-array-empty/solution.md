# 2659. Make Array Empty

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/make-array-empty/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Distinct integers sit in a queue. In one step, if the front is the smallest remaining value it is removed; otherwise it moves to the back. Count the steps until the queue is empty.

## Idea

Elements leave in increasing order of value. Picture a pointer sweeping the original positions in a circle: every step, whether it rotates or removes, is the pointer passing one element that is still present, and during one lap it passes each remaining element exactly once. The first lap passes all `n` elements. The pointer must start a new lap exactly when the next smallest value sits at an earlier position than the previous one. If that happens when `i` elements are already gone (sorted order, 0-indexed `i`), the new lap passes the `n - i` elements still present. So the answer is `n` plus `n - i` for every such wrap.

## Steps

1. Sort the indices by their value: `pos[0], pos[1], ...` is the removal order.
2. Start with `ops = n`.
3. For `i` from 1 to `n - 1`, if `pos[i] < pos[i - 1]`, add `n - i`.
4. Return `ops` (it can exceed 32 bits, so use a 64-bit type).

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the index array.
