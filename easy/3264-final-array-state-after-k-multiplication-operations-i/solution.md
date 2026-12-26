# 3264. Final Array State After K Multiplication Operations I

**Difficulty:** Easy · **Tags:** Array, Math, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeat `k` times: find the smallest value in the array (the leftmost one if it appears several times) and multiply it by `multiplier`. Return the final array.

## Idea

The limits are tiny (at most 100 elements and 10 operations), so a direct simulation is the clearest solution: each operation scans for the first minimum and multiplies it. A heap of `(value, index)` pairs would make each step O(log n), which matters only for the large version of this problem (3266).

## Steps

1. Repeat `k` times: scan for the first index holding the minimum value.
2. Multiply that element by `multiplier`.
3. Return the array.

## Complexity

- **Time:** O(k * n).
- **Space:** O(1) besides the array itself.
