# 1636. Sort Array by Increasing Frequency

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-array-by-increasing-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder an integer array so that values occurring fewer times come first; when two values occur equally often, the larger value comes first.

## Idea

Count how often each value appears, then sort the array with a composite key: frequency ascending, then value descending. Because equal values share both keys, they end up next to each other automatically.

## Steps

1. Build a frequency map of the values.
2. Sort the array by `(frequency, -value)` (or a comparator that compares frequencies first and breaks ties by the larger value).
3. Return the sorted array.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the map and the sorted copy.
