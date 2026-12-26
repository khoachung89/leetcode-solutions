# 1346. Check If N and Its Double Exist

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/check-if-n-and-its-double-exist/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether two different positions of an array hold values where one is exactly twice the other.

## Idea

Scan once and remember the values already seen in a hash set. For a new value `x`, its partner among earlier values is either `2x` (x is the half) or `x / 2` (x is the double, only possible when `x` is even). Checking before inserting means `x` never pairs with itself, which matters for 0: a single 0 is not an answer, but two zeros are.

## Steps

1. Start with an empty set.
2. For each `x`: if `2x` is in the set, or `x` is even and `x / 2` is in the set, return true.
3. Add `x` to the set.
4. Return false after the scan.

## Complexity

- **Time:** O(n) on average.
- **Space:** O(n) for the set.
