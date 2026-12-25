# 134. Gas Station

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/gas-station/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Stations sit on a circular road; each gives some fuel and each leg to the next station burns some fuel. Find the station from which a car with an empty tank can drive the whole loop once, or return -1 if none works. When an answer exists it is unique.

## Idea

Look at the net gain `gas[i] - cost[i]` of each leg. Two facts make one pass enough:

1. If the sum of all net gains is negative, no start can work. If it is non-negative, some start does.
2. If we start at `s` and first run dry while leaving station `i`, then no station between `s` and `i` can be a start either: each of them would arrive at `i` with no more fuel than we had (we reached it with a non-negative tank). So the next candidate is `i + 1`.

## Steps

1. Keep `total` (sum of all net gains), `tank` (sum since the current candidate) and `start = 0`.
2. For each station `i`, add `gas[i] - cost[i]` to both sums.
3. If `tank < 0`, set `start = i + 1` and `tank = 0`.
4. Return `start` if `total >= 0`, else -1.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
