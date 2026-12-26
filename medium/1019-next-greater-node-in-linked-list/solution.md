# 1019. Next Greater Node In Linked List

**Difficulty:** Medium · **Tags:** Array, Linked List, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/next-greater-node-in-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every node of a singly linked list, report the value of the first node further along the list whose value is strictly bigger, or 0 when there is none. The answers come back as an array in list order.

## Idea

This is the classic "next greater element" question, only stored in a list. Copy the values into an array so we can index the answer, then scan once with a stack of indices whose answer is still unknown. The values on the stack never increase from bottom to top, so when a new value arrives it settles every waiting index with a smaller value, starting from the top.

## Steps

1. Walk the list and collect the values in `vals`; make `ans` of zeros of the same length.
2. For each index `i`: while the stack is not empty and `vals[top] < vals[i]`, pop `top` and set `ans[top] = vals[i]`.
3. Push `i`.
4. Indices left on the stack never found a larger value and keep their 0.

## Complexity

- **Time:** O(n): every index is pushed and popped at most once.
- **Space:** O(n) for the values, the stack and the answer.
