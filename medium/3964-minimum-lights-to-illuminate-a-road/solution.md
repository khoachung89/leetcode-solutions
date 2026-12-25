# 3964. Minimum Lights to Illuminate a Road

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Existing bulbs light ranges of a road of `n` positions. A new bulb lights its own position and its two neighbours. Find the fewest new bulbs so that every position is lit.

## Idea
First find which positions are already lit. Each bulb lights an interval, so adding `+1` at the interval start and `-1` just after its end in a **difference array**, then taking a running sum, marks every lit position in O(n).

Then cover the dark positions greedily from the left. The leftmost dark position `p` must be lit by some new bulb; among the bulbs that can light it (at `p - 1`, `p` or `p + 1`), the one at `p + 1` reaches furthest right, covering `p, p + 1, p + 2`. Any other choice covers a subset of what is still needed, so taking it is never worse. Then continue from `p + 3`.

## Steps
1. Build the difference array from the existing bulbs and compute which positions are lit.
2. Scan `i` from 0: if lit, move on; otherwise count one bulb and jump to `i + 3`.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
