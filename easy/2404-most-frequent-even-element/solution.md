# 2404. Most Frequent Even Element

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/most-frequent-even-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the even values of the array, return the one that occurs most often; on a tie return the smaller value, and return -1 if there is no even value at all.

## Idea

Count only the even values in a hash map, then pick the entry with the highest count, breaking ties by the smaller value. Starting from `best = -1` with count 0 handles the "no even value" case for free, since any real entry has a count of at least 1.

## Steps

1. Count each even value in a map.
2. Scan the map; take an entry if its count is larger, or equal with a smaller value.
3. Return the chosen value, or -1 if the map was empty.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map in the worst case.
