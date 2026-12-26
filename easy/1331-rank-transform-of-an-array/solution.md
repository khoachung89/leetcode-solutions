# 1331. Rank Transform of an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/rank-transform-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every number by its rank: the smallest value gets 1, the next larger distinct value gets 2, and so on. Equal numbers share a rank.

## Idea

The rank of a value is its position among the **distinct** values in sorted order. Sort the distinct values once, store each one's position in a hash map, then translate the original array through the map. This is also called coordinate compression.

## Steps

1. Take the distinct values and sort them.
2. Map each to its 1-based position.
3. Build the answer by looking up every element of the original array.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the distinct values and the map.
