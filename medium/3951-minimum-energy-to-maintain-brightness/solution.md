# 3951. Minimum Energy to Maintain Brightness

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
`n` bulbs stand in a row; a lit bulb lights its own position and its two neighbours. During every time unit covered by at least one of the given inclusive intervals, at least `brightness` positions must be lit. Each lit bulb costs 1 per time unit; find the least total cost.

## Idea
The two parts are independent.
- **Bulbs per time unit.** One bulb lights at most 3 positions, so `b` bulbs light at most `3b`; and placing them at positions 1, 4, 7, ... (the last one clamped to `n - 1`) reaches `min(n, 3b)`. Since `brightness <= n`, the least number of bulbs is `ceil(brightness / 3)`, the same for every active time unit.
- **Active time units.** Overlapping intervals must not be counted twice, so the count is the length of their union: sort by start, merge intervals that overlap or touch, and add up the merged lengths.

The answer is the product, which can exceed 32 bits (it is a `long` on LeetCode).

## Steps
1. `bulbs = (brightness + 2) / 3`.
2. Sort the intervals by start and merge them, adding `end - start + 1` for each merged block.
3. Return `bulbs * total`.

## Complexity
- **Time:** O(m log m) for `m` intervals (the sort).
- **Space:** O(m) for the sorted copy.
