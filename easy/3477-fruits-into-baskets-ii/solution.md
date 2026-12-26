# 3477. Fruits Into Baskets II

**Difficulty:** Easy · **Tags:** Array, Binary Search, Segment Tree, Simulation, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/fruits-into-baskets-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Fruits are handled in order; each goes into the leftmost basket that is still empty and big enough for it. Count the fruits that find no basket.

## Idea

The sizes are small, so simply simulate: for each fruit scan the baskets from the left and take the first unused one whose capacity is large enough.

## Steps

1. Keep a `used` flag per basket.
2. For each fruit, scan the baskets left to right; take the first unused basket with enough capacity.
3. If none fits, count the fruit as unplaced.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) for the flags.
