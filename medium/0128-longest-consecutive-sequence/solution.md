# 128. Longest Consecutive Sequence

**Difficulty:** Medium · **Tags:** Array, Hash Table, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From an unsorted list of integers, find how long the longest run of consecutive values (like 4, 5, 6, 7) is, where the run may use the numbers in any order. The intended solution runs in linear time, so sorting is off the table.

## Idea

Put every number in a hash set so that "is `v` present?" costs O(1). A run of consecutive values has exactly one smallest member: the value `x` with `x - 1` missing from the set. Only from such a start do we walk upward (`x + 1`, `x + 2`, ...) to measure the run.

Starting only at run beginnings is what keeps it linear: every number is stepped over by at most one upward walk (the one belonging to its own run), so the total work across all walks is O(n). Walking from every number instead would be O(n^2) on an input like `1..n`.

Duplicates disappear in the set and do not affect the length. In C#, values are kept as `long` so that `x + 1` at `int.MaxValue` does not wrap around to `int.MinValue`.

## Steps

1. Build a set of the numbers.
2. For each value `x` in the set:
   - if `x - 1` is in the set, skip it;
   - otherwise walk `end` upward while `end + 1` is in the set, and update `best` with `end - x + 1`.
3. Return `best` (0 for an empty list).

## Complexity

- **Time:** O(n) on average; each value is visited by the loop once and by at most one walk.
- **Space:** O(n) for the set.
