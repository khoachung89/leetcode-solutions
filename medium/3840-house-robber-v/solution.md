# 3840. House Robber V

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/house-robber-v/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Houses stand in a row, each with money and a color. Two neighbouring houses may both be robbed only if their colors differ. Find the most money you can take.

## Idea
Classic house-robber DP with a softer rule. Keep two values for the prefix ending at house `i`: `take` (house `i` robbed) and `skip` (house `i` not robbed).
- `skip[i] = max(take[i-1], skip[i-1])`.
- `take[i] = nums[i] + skip[i-1]`, or `nums[i] + max(take[i-1], skip[i-1])` when the colors of `i-1` and `i` differ, because then robbing both neighbours is allowed.

## Steps
1. `take = nums[0]`, `skip = 0`.
2. For each next house, compute the new `take` with the color check, then `skip = max(old take, old skip)`.
3. Return `max(take, skip)` (64-bit: the sum can exceed 2^31).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
