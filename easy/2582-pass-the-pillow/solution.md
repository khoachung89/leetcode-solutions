# 2582. Pass the Pillow

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/pass-the-pillow/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People `1..n` stand in a row. A pillow starts with person 1 and is handed one place along the row every second; when it reaches either end, the direction flips. Return who holds it after `time` seconds.

## Idea

The movement repeats in sweeps: going from one end to the other takes exactly `n - 1` seconds. Split `time` into `sweeps` complete sweeps and `step` leftover seconds:

- after an even number of sweeps the pillow is back at person 1 and moving right, so it is at `1 + step`;
- after an odd number it is at person `n` and moving left, so it is at `n - step`.

A direct simulation also passes given the small limits, but the division gives the answer in constant time.

## Steps

1. `sweeps = time / (n - 1)`, `step = time % (n - 1)`.
2. Return `1 + step` if `sweeps` is even, otherwise `n - step`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
