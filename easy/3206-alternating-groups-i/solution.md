# 3206. Alternating Groups I

**Difficulty:** Easy · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/alternating-groups-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Tiles colored 0 or 1 stand in a circle. Count the runs of three neighbouring tiles whose middle tile has a different color from both of its sides.

## Idea
Each such run is identified by its middle tile, so count the tiles that differ from both circular neighbours. The neighbour before index 0 is the last tile and the neighbour after the last tile is index 0, which modulo arithmetic handles.

## Steps
1. For each index `i`, compare `colors[i]` with `colors[(i - 1 + n) % n]` and `colors[(i + 1) % n]`.
2. Count the indexes where both differ.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
