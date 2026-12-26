# 475. Heaters

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/heaters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses and heaters sit at integer positions on a line. All heaters share one warming radius. Find the smallest radius that puts every house within reach of at least one heater.

## Idea

A house is warm exactly when its **nearest** heater is within the radius, so the answer is the largest "distance to the nearest heater" over all houses. The work is finding each house's nearest heater quickly.

After sorting both lists, the nearest heater of a house never lies to the left of the nearest heater of the previous (smaller) house. So one pointer into the heaters only moves forward: for each house, step it ahead while the next heater is at least as close. That makes the whole scan linear after sorting. (Binary searching each house among the sorted heaters gives the same answer in O(n log m).)

## Steps

1. Sort `houses` and `heaters`.
2. Set `h = 0`, `radius = 0`.
3. For each house `x`: while `h + 1` is a heater and `|heaters[h+1] - x| <= |heaters[h] - x|`, increase `h`. Then `radius = max(radius, |heaters[h] - x|)`.
4. Return `radius`.

## Complexity

- **Time:** O(n log n + m log m) for the sorts; the scan is O(n + m).
- **Space:** O(n + m) for the sorted copies.
