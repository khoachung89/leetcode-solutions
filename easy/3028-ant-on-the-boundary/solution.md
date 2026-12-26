# 3028. Ant on the Boundary

**Difficulty:** Easy · **Tags:** Array, Simulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/ant-on-the-boundary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An ant starts on a boundary and moves left or right by the amounts in the array, one move at a time. Count how many moves end with the ant exactly on the boundary. Passing over it in the middle of a move does not count.

## Idea

The ant's position after each move is a running prefix sum. Since only the position at the end of each move matters, count how many prefix sums are 0.

## Steps

1. `position = 0`, `returns = 0`.
2. For each step, add it to `position`; if `position == 0`, increment `returns`.
3. Return `returns`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
