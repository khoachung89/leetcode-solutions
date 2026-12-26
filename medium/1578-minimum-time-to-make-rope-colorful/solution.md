# 1578. Minimum Time to Make Rope Colorful

**Difficulty:** Medium · **Tags:** Array, String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-make-rope-colorful/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Balloons in a row each have a colour and a removal time. Remove balloons so that no two neighbours share a colour, minimising the total removal time.

## Idea

Removing a balloon never makes two balloons of different runs adjacent with the same colour, so each maximal run of equal colours can be handled on its own. Inside a run all but one balloon must go, and the cheapest choice keeps the one with the largest time: the run costs `sum - max`. In one pass, keep the largest time seen in the current run; for each new balloon of the same run, pay the smaller of it and the current keeper.

## Steps

1. `total = 0`, `keep = 0`.
2. For each balloon `i` with time `t`: if its colour differs from the previous one, reset `keep = 0`.
3. `total += min(keep, t)`, then `keep = max(keep, t)`.
4. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
