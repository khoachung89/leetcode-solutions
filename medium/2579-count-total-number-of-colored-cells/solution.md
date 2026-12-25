# 2579. Count Total Number of Colored Cells

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/count-total-number-of-colored-cells/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an endless grid one cell is coloured at the start, and every later minute colours each blank cell that touches a coloured one by a side. Return how many cells are coloured after `n` minutes.

## Idea

After each minute the coloured region is a diamond (all cells within Manhattan distance `n - 1` of the first one). Going from minute `k - 1` to minute `k` adds the ring at distance `k - 1`, and a ring at distance `d >= 1` has exactly `4d` cells (one per unit step along each of the four sloped sides). So the total is

`1 + 4 * (1 + 2 + ... + (n - 1)) = 1 + 2n(n - 1)`.

Another way to see it: the diamond is two stacked squares, `n^2 + (n - 1)^2`, which is the same number.

For `n = 10^5` the result is about `2 * 10^10`, which needs a 64-bit integer in C#.

## Steps

1. Return `1 + 2 * n * (n - 1)`, computed in 64 bits.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
