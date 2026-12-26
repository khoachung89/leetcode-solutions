# 316. Remove Duplicate Letters

**Difficulty:** Medium · **Tags:** String, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/remove-duplicate-letters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete letters from a lowercase string so that each distinct letter remains exactly once, keeping the original relative order, and among all such results return the alphabetically smallest one.

## Idea

Build the answer left to right on a stack and keep it as small as possible at every moment. When a new letter `c` arrives and the letter on top of the stack is larger than `c`, the result would be smaller with `c` earlier, but we may only remove that larger letter if it appears again later in the string (otherwise we would lose it for good). So pop while the top is bigger than `c` and occurs again after the current position. A letter that is already on the stack is skipped: its current place is already the best it can get, since everything that could have displaced it was handled when it was pushed.

## Steps

1. Record the last index of every letter.
2. For each position `i` with letter `c`:
   - if `c` is already in the stack, skip it;
   - while the top is greater than `c` and its last index is after `i`, pop it and mark it as not in the stack;
   - push `c` and mark it.
3. The stack, read bottom to top, is the answer.

## Complexity

- **Time:** O(n), each letter is pushed and popped at most once.
- **Space:** O(1) beyond the output: at most 26 letters on the stack.
