# 2798. Number of Employees Who Met the Target

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/number-of-employees-who-met-the-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given how many hours each employee worked and a required minimum, count the employees whose hours are at least that minimum.

## Idea

Each employee is judged on their own, so one pass with a counter is all it takes. The only trap is the comparison: meeting the target exactly counts, so use `>=`.

## Steps

1. Start a counter at 0.
2. For each value in `hours`, add one when it is at least `target`.
3. Return the counter.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
