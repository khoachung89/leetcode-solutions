# 1560. Most Visited Sector in a Circular Track

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/most-visited-sector-in-a-circular-track/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A runner goes around a circular track of `n` numbered sectors, always in increasing order, passing through a list of checkpoint sectors. Return, in ascending order, the sectors that are visited the most times.

## Idea

The checkpoints in the middle do not matter: the runner simply walks forward from the first sector to the last one, possibly circling several times. Every complete lap adds exactly one visit to every sector, so it does not change which sectors lead. What remains is the forward walk from `start` to `finish` (both included), and those sectors are exactly the most visited ones. If `start <= finish` that is the range `start..finish`; otherwise the walk wraps around, covering `1..finish` and `start..n`.

## Steps

1. Let `start = rounds[0]` and `finish = rounds[last]`.
2. If `start <= finish`, return `start, ..., finish`.
3. Otherwise return `1, ..., finish` followed by `start, ..., n` (already ascending).

## Complexity

- **Time:** O(n) to build the answer.
- **Space:** O(1) besides the output.
