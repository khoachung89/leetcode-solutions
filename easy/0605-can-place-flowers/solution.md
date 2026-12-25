# 605. Can Place Flowers

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/can-place-flowers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of plots is given as 0s (empty) and 1s (planted). No two flowers may stand in neighbouring plots. Decide whether `n` more flowers can be added without breaking that rule.

## Idea

Scanning left to right, plant in an empty plot as soon as both neighbours are free. Planting early never hurts: if an optimal arrangement skips the first legal plot `i` and uses some later plot instead, moving that flower back to `i` can only free space on the right. So the greedy count is the maximum number of new flowers, and we just compare it with `n`.

## Steps

1. Keep a flag `prevPlanted`: whether the plot to the left holds a flower (original or newly placed).
2. For each plot `i`:
   - if it already has a flower, set the flag;
   - if it is empty, the left side is free and the right side is the border or empty, plant (decrease `n`) and set the flag;
   - otherwise clear the flag.
3. Stop early once `n` reaches 0; answer `n <= 0`.

## Complexity

- **Time:** O(m), one pass over the row.
- **Space:** O(1); the input is not modified.
