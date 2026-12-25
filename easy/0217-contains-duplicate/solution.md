# 217. Contains Duplicate

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/contains-duplicate/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Report whether any value occurs more than once in an integer array.

## Idea

Comparing every pair takes O(n²). Instead remember each value as we pass it; a value that is already remembered is a repeat. A hash set answers "have I seen this?" in constant time on average, and we can stop at the first repeat.

## Steps

1. Start with an empty set.
2. For each value: if it is in the set, return `true`; otherwise add it.
3. If the loop finishes, return `false`.

Sorting and comparing neighbours also works in O(n log n) time with O(1) extra space, if memory matters more than speed.

## Complexity

- **Time:** O(n) on average.
- **Space:** O(n) for the set.
