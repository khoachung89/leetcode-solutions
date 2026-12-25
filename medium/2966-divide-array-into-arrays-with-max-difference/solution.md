# 2966. Divide Array Into Arrays With Max Difference

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split an array whose length is a multiple of 3 into groups of three so that inside every group the largest and smallest values differ by at most `k`. Return the groups (any valid split, in any order), or an empty list if it cannot be done.

## Idea

Sort the numbers. The smallest value has to go into some group with two others, and the narrowest group it can possibly be in is the one with the next two smallest values. If even that group spans more than `k`, no split works. If it fits, taking exactly those two partners is never worse than taking larger ones: swapping a partner for a smaller unused value can only shrink every group's range. Repeating the argument on what is left means the split into consecutive triples of the sorted array works whenever any split does.

## Steps

1. Sort a copy of `nums`.
2. For every block `i, i + 1, i + 2` (step 3): if `sorted[i + 2] - sorted[i] > k`, return `[]`; otherwise add the block as a group.
3. Return the groups.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy and the output.
