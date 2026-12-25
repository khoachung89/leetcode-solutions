# 3923. Minimum Generations to Target Point

**Difficulty:** Medium · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-generations-to-target-point/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Start with a set of 3D integer points. Each generation adds the rounded-down midpoint of every pair of different points available so far (all at once). Find how many generations it takes until a given target point is available, or `-1` if it never appears.

## Idea
Every coordinate stays within `0..6`, because a rounded-down average never leaves the range of its inputs. So at most `7^3 = 343` distinct points can ever exist, and we can simply simulate. The set of available points only grows; once a generation adds nothing new, no later generation can either, so the target is unreachable.

## Steps
1. Put the initial points in a set; if the target is there, return 0.
2. Repeat: compute the midpoint of every pair of points in the set, collect the ones not yet present.
3. If none are new, return `-1`; otherwise add them and increase the generation count.
4. Stop as soon as the target is in the set.

## Complexity
- **Time:** O(G · P^2) with `P <= 343` points and `G <= 343` generations; in practice only a handful of generations run.
- **Space:** O(P).
