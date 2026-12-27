# 1748. Sum of Unique Elements

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-unique-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the values that occur exactly once in an array; values that repeat contribute nothing.

## Idea

Count how often each value occurs, then sum the values whose count is 1. A hash map does the counting; since the values are small (1 to 100), a fixed array of 101 counters would work just as well.

## Steps

1. Count every value in a hash map.
2. Sum the values whose count is exactly 1.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map (O(1) with a fixed 101-slot array).
