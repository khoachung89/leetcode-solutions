# 2597. The Number of Beautiful Subsets

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Dynamic Programming, Backtracking, Sorting, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/the-number-of-beautiful-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty subsets of the array (chosen by index, so equal values are distinct picks) in which no two chosen numbers differ by exactly `k`.

## Idea

Two values can only clash if they have the same remainder modulo `k`, so the values split into independent groups by `v % k`; the answers multiply. Inside one group, sort the distinct values: a clash can only happen between neighbours in that sorted list that are exactly `k` apart. That is the house-robber pattern on a line. For each distinct value with multiplicity `c` there are `2^c - 1` non-empty ways to pick copies of it. Keep two counts while walking the group: `skip` (subsets of the prefix that do not use the current value) and `take` (those that do). If the current value is exactly `k` above the previous one, taking it is only allowed after skipping the previous one; otherwise it combines with everything. Multiply the group totals and subtract 1 for the empty subset. Backtracking over the at most 20 elements also passes, but this is linear after sorting.

## Steps

1. Count each value; bucket the distinct values by `v % k`.
2. For each bucket, sort it and run: `all = skip + take`; `take = (adjacent by k ? skip : all) * (2^c - 1)`; `skip = all`.
3. Multiply `skip + take` of every bucket into `total`.
4. Return `total - 1`.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n).
