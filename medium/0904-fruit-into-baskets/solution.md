# 904. Fruit Into Baskets

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/fruit-into-baskets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each tree in a row bears one fruit type. Find the longest stretch of consecutive trees that contains at most two different fruit types.

## Idea

This is "longest subarray with at most two distinct values", a classic sliding window. Extend the right end one tree at a time and keep a count per fruit type inside the window. When a third type appears, move the left end forward, decreasing counts and dropping types that reach zero, until only two types remain. The window is always valid after the shrink, so its length is a candidate answer.

## Steps

1. Keep a map `count` from type to frequency in the window `[left, right]`.
2. For each `right`, add `fruits[right]` to the map.
3. While the map holds more than two types, remove `fruits[left]` and advance `left`.
4. Record `right - left + 1` as a candidate maximum.

## Complexity

- **Time:** O(n): each index enters and leaves the window at most once.
- **Space:** O(1): the map never holds more than three types.
