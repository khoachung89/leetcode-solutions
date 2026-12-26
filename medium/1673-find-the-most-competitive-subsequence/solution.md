# 1673. Find the Most Competitive Subsequence

**Difficulty:** Medium · **Tags:** Array, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/find-the-most-competitive-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick `k` elements of the array, keeping their order, so that the picked sequence is as small as possible when compared position by position (the first position that differs decides).

## Idea

The first position matters most, so we want each early slot to hold the smallest value we can still afford. Scan left to right with a stack holding the current answer. When a new value `x` is smaller than the top of the stack, the top is a worse choice for that slot, so we throw it away, but only if we can still fill `k` slots afterwards: the stack minus one, plus the `n - i` elements from `i` on, must be at least `k`. The stack ends up increasing wherever we had room to fix it.

This is the classic "remove digits to get the smallest number" greedy, with the budget expressed as a required length instead of a number of deletions.

## Steps

1. Start with an empty stack.
2. For each index `i` with value `x`:
   - while the stack is not empty, its top is greater than `x`, and `len(stack) - 1 + (n - i) >= k`, pop;
   - if the stack holds fewer than `k` items, push `x`.
3. Return the stack (exactly `k` items).

## Complexity

- **Time:** O(n): each element is pushed and popped at most once.
- **Space:** O(k) for the stack.
