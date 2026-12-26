# 4024. Nearest Available Drone

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/nearest-available-drone/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Among drones whose Manhattan distance to the target is within their range, return the index of the closest one (smallest index on ties), or -1.

## Idea
A single pass is enough: compute each drone's distance, skip it if the distance exceeds its range, and keep it if it is strictly closer than the best so far. Using a strict comparison keeps the earlier index on ties.

## Steps
1. Set best = -1 and best distance = infinity.
2. For each drone, compute `|x - tx| + |y - ty|`.
3. If it is within range and strictly smaller than the best distance, record it.
4. Return best.

## Complexity
- **Time:** O(number of drones).
- **Space:** O(1).
