# 874. Walking Robot Simulation

**Difficulty:** Medium · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/walking-robot-simulation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot starts at the origin facing north and follows a list of commands: turn left, turn right, or walk a number of unit steps. Steps into an obstacle cell are blocked (the robot stays put for the rest of that command). Return the largest squared Euclidean distance from the origin the robot ever reaches.

## Idea

Simulate step by step. Encode the four headings as indices into direction vectors (north, east, south, west), so a right turn is `+1 mod 4` and a left turn is `+3 mod 4`. Put the obstacles in a hash set so checking the next cell is O(1). Each walk command moves at most 9 steps, so step-by-step simulation is cheap. The maximum distance can only change at the end of a walk command, so check it there.

## Steps

1. Store the obstacles in a set of coordinates.
2. Start at `(0, 0)` with heading 0 (north).
3. For each command: turn on -2 / -1; otherwise move one cell at a time, stopping early when the next cell is an obstacle, then update the best `x^2 + y^2`.
4. Return the best value.

Note: an obstacle may sit at the origin; it only matters if the robot tries to walk back into it.

## Complexity

- **Time:** O(c + o), where c is the total number of unit steps (at most 9 per command) and o the number of obstacles.
- **Space:** O(o) for the obstacle set.
