# 2580. Count Ways to Group Overlapping Ranges

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a list of inclusive integer ranges into two groups (either may be empty) so that any two ranges sharing at least one integer end up in the same group. Count the possible splits modulo 10^9 + 7.

## Idea

Overlap forces ranges together, and the forcing is transitive: if A overlaps B and B overlaps C, all three must share a group even when A and C do not touch. So the ranges fall into connected blocks, exactly the blocks that merging intervals (problem 56) produces. Ranges in different blocks never overlap, so each block can go to either group independently: the answer is `2^blocks`.

To count blocks, sort by start and keep `reach`, the largest end seen so far. A range whose start is beyond `reach` touches nothing earlier and opens a new block. Because the ends are inclusive, a range starting exactly at `reach` still overlaps.

## Steps

1. Sort the ranges by start.
2. Set `ways = 1`, `reach = -1`.
3. For each range: if `start > reach`, double `ways` modulo 10^9 + 7. Then `reach = max(reach, end)`.
4. Return `ways`.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy (O(log n) if sorting in place).
