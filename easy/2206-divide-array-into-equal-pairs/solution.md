# 2206. Divide Array Into Equal Pairs

**Difficulty:** Easy · **Tags:** Array, Hash Table, Bit Manipulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/divide-array-into-equal-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of even length must be split into pairs whose two elements are equal, every element used once. Say whether that is possible.

## Idea

Pairs never mix values, so each value has to be paired only with copies of itself. That works exactly when every value occurs an even number of times. Values are small (1 to 500), so a fixed counting array is enough.

## Steps

1. Count each value in an array of size 501.
2. Return true if every count is even, false otherwise.

## Complexity

- **Time:** O(n + 500).
- **Space:** O(500), constant.
