# 1985. Find the Kth Largest Integer in the Array

**Difficulty:** Medium · **Tags:** Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect · [Problem on LeetCode](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds non-negative integers written as strings, possibly far too long for any built-in integer type. Return the string of the `k`-th largest value, counting duplicates separately.

## Idea

The strings have no leading zeros, so numeric order is easy to get without converting: a longer string is a larger number, and two strings of the same length compare exactly like text. Sort by that rule in descending order and pick position `k - 1`.

## Steps

1. Sort a copy of `nums` with the comparator: longer first; for equal lengths, the lexicographically larger first.
2. Return element `k - 1`.

A min-heap of size `k` with the same comparator, or quickselect, also works and saves time when `k` is small.

## Complexity

- **Time:** O(n log n * L), where `L` is the string length (a comparison may scan the strings).
- **Space:** O(n) for the sorted copy.
