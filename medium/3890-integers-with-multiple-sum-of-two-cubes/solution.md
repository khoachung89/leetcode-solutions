# 3890. Integers With Multiple Sum of Two Cubes

**Difficulty:** Medium · **Tags:** Hash Table, Sorting, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List, in increasing order, every number up to `n` that can be written as `a³ + b³` with `1 <= a <= b` in at least two different ways (like 1729 = 1³ + 12³ = 9³ + 10³).

## Idea

Since `n <= 10^9`, `b` is at most 1000, so the pairs `(a, b)` with `a <= b` and `a³ + b³ <= n` number only about half a million. Enumerate them all, count how many pairs give each sum in a hash map, and keep the sums seen at least twice.

## Steps

1. For `a = 1, 2, ...` while `2a³ <= n`, and for `b = a, a + 1, ...` while `a³ + b³ <= n`, increment `count[a³ + b³]`.
2. Collect the sums with count at least 2 and sort them.

## Complexity

- **Time:** O(n^(2/3)) pairs, plus sorting the (few) results.
- **Space:** O(n^(2/3)) for the map.
