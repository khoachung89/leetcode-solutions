# 456. 132 Pattern

**Difficulty:** Medium · **Tags:** Array, Binary Search, Stack, Monotonic Stack, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/132-pattern/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the array has three positions `i < j < k` whose values are shaped like "1, 3, 2": the first is the smallest, the middle is the largest, and the last lies strictly between them.

## Idea

Scan from the **right** and try to make every element the "1". For that we want, among pairs `(j, k)` to its right with `nums[j] > nums[k]`, the **largest possible "2"** (`nums[k]`): a "1" works if it is below that value. Call it `third`.

A monotonic stack maintains it. The stack holds values seen so far (to the right) in decreasing order from bottom to top. When a new value `x` arrives:

- if `x < third`, then `x` is a valid "1": return true;
- otherwise `x` acts as a "3": every stack value smaller than `x` lies to its right and is smaller, so it is a valid "2" for this "3". Pop them all into `third`; the last one popped is the largest of them. Every value still on the stack, or pushed later without returning true, is at least `third`, so `third` never decreases;
- push `x`.

Popped values are never needed again: the "3" that popped them (`x`) is larger and further left, so it serves as a partner at least as well as they did.

## Steps

1. `third = -infinity`, empty stack.
2. For `x` from the last element to the first:
   1. If `x < third`, return true.
   2. While the stack top is smaller than `x`, pop it into `third`.
   3. Push `x`.
3. Return false.

## Complexity

- **Time:** O(n), each value is pushed and popped at most once.
- **Space:** O(n) for the stack.
