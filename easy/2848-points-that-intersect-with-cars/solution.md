# 2848. Points That Intersect With Cars

**Difficulty:** Easy · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/points-that-intersect-with-cars/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each car covers a closed segment of integer points on a line. Count the integer points covered by at least one car.

## Idea

Mark each segment in a difference array: `+1` at its start and `-1` just after its end. A running sum over the array then tells how many cars cover each point, and we count the points where that number is positive. Overlaps are handled for free, since a point is counted once however many cars cover it.

## Steps

1. Let `top` be the largest end; make a difference array of size `top + 2`.
2. For every car `[start, end]`, add 1 at `start` and subtract 1 at `end + 1`.
3. Sweep `p = 0..top`, keeping the running sum; count each `p` where it is above 0.

## Complexity

- **Time:** O(n + top), where `top <= 100`.
- **Space:** O(top).
