# 739. Daily Temperatures

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/daily-temperatures/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each day in a list of temperatures, report how many days you must wait until a strictly warmer day, or 0 if none comes.

## Idea

This is the "next greater element" question. Keep a stack of days that are still waiting for a warmer day. Their temperatures are non-increasing from bottom to top, because a warmer day would already have answered every colder day below it. When a new day arrives, it answers every waiting day on top that is colder, and then waits itself.

## Steps

1. Start with an answer array of zeros and an empty stack of indices.
2. For each day `i`: while the stack is not empty and the day on top is colder than day `i`, pop it as `j` and set `ans[j] = i - j`.
3. Push `i`.
4. Days left on the stack never see a warmer day and keep their 0.

## Complexity

- **Time:** O(n), each index is pushed and popped at most once.
- **Space:** O(n) for the stack.
