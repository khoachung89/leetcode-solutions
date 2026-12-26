# 3178. Find the Child Who Has the Ball After K Seconds

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` children stand in a line numbered `0..n-1`. Child 0 holds a ball that moves one child to the right each second and bounces back whenever it reaches either end. Return which child holds it after `k` seconds.

## Idea

The ball's motion repeats: it goes from child 0 to child `n-1` in `n-1` seconds and back in another `n-1`, so the period is `2(n-1)`. Reduce `r = k mod 2(n-1)`. During the first half (`r ≤ n-1`) the ball is at child `r`; during the way back it is at `2(n-1) - r`.

## Steps

1. `period = 2 * (n - 1)`, `r = k % period`.
2. Return `r` if `r < n`, else `period - r`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
