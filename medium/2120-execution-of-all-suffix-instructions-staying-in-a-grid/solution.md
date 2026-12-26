# 2120. Execution of All Suffix Instructions Staying in a Grid

**Difficulty:** Medium · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot sits on a cell of an `n x n` grid and receives a string of moves `L`, `R`, `U`, `D`. For each starting index `i`, run the moves from `i` onward from the same starting cell and report how many moves succeed before the robot would step off the grid (or the moves run out).

## Idea

The string has at most a few hundred moves, so trying every suffix separately costs O(m²), which is small. Each run starts again from `startPos`, moves one step at a time, and stops at the first move that leaves the grid; the number of moves made before that is the answer for that suffix.

(An O(m) solution exists that works backwards with hash maps of displacements, but the direct simulation is clear and fast enough here.)

## Steps

1. For each start index `i`, place the robot at `startPos` and set `count = 0`.
2. For `j = i, i+1, ...`, apply move `s[j]`. If the new cell is outside `0..n-1` in either coordinate, stop; otherwise increase `count`.
3. Record `count` as `answer[i]`.

## Complexity

- **Time:** O(m²) for `m = len(s)`.
- **Space:** O(1) besides the output.
