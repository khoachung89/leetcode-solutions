# 594. Longest Harmonious Subsequence

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sliding Window, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/longest-harmonious-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a sequence harmonious when its largest and smallest values differ by exactly 1. Find the length of the longest harmonious subsequence of an array, or 0 if there is none.

## Idea

A subsequence may skip elements freely and its order does not matter for the max-min test, so only *which values* we take matters. A max-min gap of exactly 1 means the subsequence uses just two values, `x` and `x + 1`, and both must appear. Taking every copy of both is best, so the answer for a pair is `count[x] + count[x+1]`. Count the values once, then try each `x`.

## Steps

1. Build a hash map from value to its number of occurrences.
2. For each value `x` in the map, if `x + 1` is also present, update the best with `count[x] + count[x + 1]`.
3. Return the best (0 if no such pair exists).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
