# 3731. Find Missing Elements

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-missing-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds distinct numbers; list, in increasing order, every integer between its minimum and maximum that does not appear in it.

## Idea

Put the values in a set and walk from the minimum to the maximum, keeping the numbers that are missing. The range is at most 100 wide, so this is tiny.

## Steps

1. Build a set of the values and find the minimum and maximum.
2. Collect every integer in that range that is not in the set.

## Complexity

- **Time:** O(n + range).
- **Space:** O(n).
