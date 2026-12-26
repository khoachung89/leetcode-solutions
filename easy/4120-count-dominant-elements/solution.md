# 4120. Count Dominant Elements

**Difficulty:** Easy · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/count-dominant-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the elements that are at least the average of their existing neighbours (one or two of them). An element with no neighbours at all counts.

## Idea
Look at each element once, gather the neighbours that exist, and compare. To avoid fractions, compare `x * count >= sum` instead of `x >= sum / count`. With no neighbours both sides are 0, so a lone element counts automatically.

## Steps
1. For each index `i`, add up the neighbours that exist (`i - 1`, `i + 1`) and count them.
2. Count `i` when `nums[i] * count >= sum`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
