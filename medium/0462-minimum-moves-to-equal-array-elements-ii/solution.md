# 462. Minimum Moves to Equal Array Elements II

**Difficulty:** Medium · **Tags:** Array, Math, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each move adds 1 to or subtracts 1 from one element. Find the fewest moves that make every element of the array equal.

## Idea

If all elements end at value `t`, the cost is `sum |x - t|`. This sum of distances is smallest when `t` is a median: moving `t` one step toward the side that holds more elements lowers the cost, so the best point has as many elements on its left as on its right. Any median works, and the median is always one of the array values, so the target never has to be searched for.

## Steps

1. Sort a copy of the array.
2. Take the middle element `sorted[n / 2]` as the target.
3. Return the sum of `|x - target|` over all elements.

## Complexity

- **Time:** O(n log n) for the sort (quickselect would give O(n) on average).
- **Space:** O(n) for the sorted copy.
