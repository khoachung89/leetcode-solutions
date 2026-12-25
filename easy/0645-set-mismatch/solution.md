# 645. Set Mismatch

**Difficulty:** Easy · **Tags:** Array, Hash Table, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/set-mismatch/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array should contain each number from 1 to n exactly once, but one value was overwritten by a copy of another. Return the value that now appears twice and the value that disappeared, in that order.

## Idea

Values are confined to `1..n`, so an array of `n + 1` counters works as a perfect hash table. After counting, the value with count 2 is the duplicate and the value with count 0 is the missing one.

(An O(1)-space alternative uses the sum and the sum of squares, or XOR, but the counting version is the clearest and still linear.)

## Steps

1. Build `count[v]` for every value.
2. Scan `v = 1..n`: count 2 gives the duplicate, count 0 gives the missing number.
3. Return `[duplicate, missing]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counters.
