# 962. Maximum Width Ramp

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/maximum-width-ramp/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the largest distance `j - i` between two positions `i < j` of an array with `nums[i] <= nums[j]`, or 0 if no such pair exists.

## Idea

A start `i` is only worth considering if no earlier position holds a value that is as small or smaller: such an earlier position would give a wider ramp with the same ends. So the useful starts are the positions where a new strict minimum appears, scanning left to right. Their values strictly decrease, so they form a decreasing stack.

Now scan possible ends `j` from the right. For the start on top of the stack (the smallest value, latest index), the first `j` from the right with `nums[j] >= nums[top]` is its farthest valid end, so record `j - top` and pop it. Keep popping while the new top also fits this `j`; then move `j` left. Each start is popped once.

## Steps

1. Push every index whose value is smaller than the value at the current stack top (the stack starts empty).
2. For `j` from the last index down to 0: while the stack is not empty and `nums[top] <= nums[j]`, update the answer with `j - top` and pop.
3. Return the best width.

## Complexity

- **Time:** O(n), each index is pushed and popped at most once.
- **Space:** O(n) for the stack.
