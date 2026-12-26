# 1033. Moving Stones Until Consecutive

**Difficulty:** Medium · **Tags:** Math, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/moving-stones-until-consecutive/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Three stones sit at distinct integer positions. A move takes an outer stone (smallest or largest position) and puts it on a free integer spot strictly between the two outer positions. The game ends when the stones occupy three consecutive positions. Return the fewest and the most moves the game can take.

## Idea

Sort the positions to `x < y < z`. There are `z - x - 2` empty slots between the outer stones, and every move removes at least one of them from the span.

- **Most:** move an outer stone just one step inward each time. Each move removes exactly one empty slot, so the maximum is `z - x - 2`.
- **Fewest:** 0 if already consecutive. 1 if one of the gaps `y - x` or `z - y` is at most 2: either two stones already touch (jump the third next to them) or there is a single free spot between two stones (jump the third into it). Otherwise 2: move each outer stone next to `y`.

## Steps

1. Sort the three values into `x, y, z`.
2. `most = z - x - 2`.
3. `least = 0` if `z - x == 2`; else `1` if `y - x <= 2` or `z - y <= 2`; else `2`.
4. Return `[least, most]`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
