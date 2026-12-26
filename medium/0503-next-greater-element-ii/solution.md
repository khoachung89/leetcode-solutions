# 503. Next Greater Element II

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/next-greater-element-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is circular: after the last element the search wraps around to the first. For every position, return the first strictly larger value met when walking forward (with wrap-around), or -1 if none exists.

## Idea

Without the wrap-around this is the classic monotonic-stack problem (see 496): keep indices that are still waiting for an answer, whose values are decreasing from bottom to top; a new value `x` answers every waiting index with a smaller value.

The circle only means an element near the end may find its answer among the elements before it. Walking the array a second time (index `i % n`) gives each waiting element that chance. Elements are pushed only during the first pass; the second pass only pops and answers. Anything still on the stack afterwards is the maximum (or a tie of it) and keeps -1.

Indices are stored instead of values, because duplicates are allowed and the answer must be written to the right position.

## Steps

1. Fill `result` with -1 and start with an empty stack of indices.
2. For `i` from 0 to `2n - 1`, let `x = nums[i % n]`.
3. While the value at the top index is smaller than `x`, pop that index and set its answer to `x`.
4. If `i < n`, push `i`.
5. Return `result`.

## Complexity

- **Time:** O(n), each index is pushed and popped at most once over the 2n steps.
- **Space:** O(n) for the stack.
