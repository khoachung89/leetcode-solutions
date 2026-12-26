# 1041. Robot Bounded In Circle

**Difficulty:** Medium · **Tags:** Math, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/robot-bounded-in-circle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot starts at the origin facing north and repeats a string of moves (`G` one step forward, `L` and `R` quarter turns) forever. Decide whether it stays inside some bounded region.

## Idea

Run the string once. Each pass applies the same displacement, rotated by the heading the robot has at the start of that pass.

- If the robot is back at the origin, it repeats the same loop forever: bounded.
- If it still faces north but has moved, every pass adds the same vector: it drifts away.
- If it faces any other direction, the displacement vectors rotate. After 2 passes (facing south) or 4 passes (facing east/west) they cancel out and the robot is back at the origin: bounded.

## Steps

1. Start at `(0, 0)` with direction `(0, 1)`.
2. For `G` add the direction to the position; for `L` turn it to `(-dy, dx)`; for `R` to `(dy, -dx)`.
3. Return true if the position is the origin or the direction is not `(0, 1)`.

## Complexity

- **Time:** O(n) for one pass over the string.
- **Space:** O(1).
