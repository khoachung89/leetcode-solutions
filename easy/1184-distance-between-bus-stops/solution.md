# 1184. Distance Between Bus Stops

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/distance-between-bus-stops/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Bus stops sit on a loop, and `distance[i]` is the length of the road from stop `i` to the next stop. Return the length of the shorter way around the loop between two given stops.

## Idea

There are exactly two routes: forward from the smaller index to the larger one, or the rest of the loop. The first is the sum of `distance[lo..hi)`, and the second is the total length minus that sum. Taking `lo` and `hi` as the smaller and larger of the two stops avoids any wrap-around arithmetic.

## Steps

1. Let `lo = min(start, destination)` and `hi = max(start, destination)`.
2. Sum `distance[lo..hi)` into `clockwise` and all of `distance` into `total`.
3. Return `min(clockwise, total - clockwise)`.

## Complexity

- **Time:** O(n), one pass over the array.
- **Space:** O(1).
