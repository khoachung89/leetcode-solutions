# 908. Smallest Range I

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/smallest-range-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each number of an array may be shifted by any amount between `-k` and `k` (at most once per element). Return the smallest possible difference between the largest and smallest value afterwards.

## Idea

Only the two extremes matter. Every value lies between `min` and `max`, and each can move independently, so the best we can do is pull `min` up by `k` and push `max` down by `k`, which narrows the gap by `2k`. Every value in between can be moved to land inside that narrowed band. If `2k` is at least the gap, all values can meet at one point and the answer is 0.

## Steps

1. Find `min` and `max` of the array.
2. Return `max(0, max - min - 2k)`.

## Complexity

- **Time:** O(n) for one scan.
- **Space:** O(1).
