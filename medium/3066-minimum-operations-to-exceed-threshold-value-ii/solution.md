# 3066. Minimum Operations to Exceed Threshold Value II

**Difficulty:** Medium · **Tags:** Array, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take the two smallest numbers `x ≤ y`, replace them by `2x + y`, and count the operations until every number is at least `k`.

## Idea

The rule always involves the current two smallest values, so a min-heap simulates it directly. Stop as soon as the heap's minimum reaches `k`. The new values can exceed the 32-bit range, so use 64-bit integers where the language needs them.

## Steps

1. Build a min-heap of the numbers.
2. While the minimum is below `k`, pop two values `x ≤ y`, push `2x + y` and count one operation.
3. Return the count.

## Complexity

- **Time:** O(n log n)
- **Space:** O(n)
