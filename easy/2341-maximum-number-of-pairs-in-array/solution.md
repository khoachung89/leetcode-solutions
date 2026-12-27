# 2341. Maximum Number of Pairs in Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-pairs-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly remove two equal numbers from the array for as long as possible. Report how many pairs were removed and how many numbers are left.

## Idea

Pairs only form between equal values, so each value is independent. A value seen `c` times gives `c / 2` pairs (integer division), whatever the order of removals. Everything that was not paired is left over: `n - 2 · pairs`.

## Steps

1. Count how often each value occurs.
2. Sum `c / 2` over all counts to get `pairs`.
3. Return `[pairs, n - 2 * pairs]`.

## Complexity

- **Time:** O(n).
- **Space:** O(k) for the counts of the `k` distinct values.
