# 1381. Design a Stack With Increment Operation

**Difficulty:** Medium · **Tags:** Array, Stack, Design · [Problem on LeetCode](https://leetcode.com/problems/design-a-stack-with-increment-operation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a stack with a capacity limit that supports push (ignored when full), pop (returns -1 when empty) and an operation that adds a value to the bottom `k` elements.

## Idea

Adding to `k` elements one by one costs O(k). Instead, record the addition lazily at the highest affected index: `inc[i] += val` means "everything at index `i` and below still owes `val`". When the top element at index `i` is popped, it receives `inc[i]`, and the same debt is handed down to `inc[i - 1]`, since the element below is also covered. Every operation becomes O(1).

## Steps

1. Keep two arrays: `items` and `inc`, of the same length.
2. `push(x)`: if there is room, append `x` and a `0`.
3. `pop()`: if empty return -1. Otherwise remove the top's `inc` value, add it to the new top's `inc` (if any), and return the removed item plus that value.
4. `increment(k, val)`: let `i = min(k, size) - 1`; if `i >= 0`, add `val` to `inc[i]`.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(maxSize).
