# 4038. Count Integers Appearing in a Single Block

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-integers-appearing-in-a-single-block/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the distinct values whose occurrences form one contiguous run in the array.

## Idea
A value forms one block exactly when the span from its first to its last occurrence contains nothing else, i.e. `last - first + 1` equals its count.

## Steps
1. Record first index, last index and count for every value in one pass.
2. Count values with `last - first + 1 == count`.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
