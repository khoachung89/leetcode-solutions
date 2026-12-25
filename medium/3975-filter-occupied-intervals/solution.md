# 3975. Filter Occupied Intervals

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/filter-occupied-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given inclusive integer intervals (possibly overlapping) and one inclusive free window, merge the intervals that overlap or sit right next to each other, delete every point of the free window, and return what remains as the fewest sorted, disjoint intervals.

## Idea

This is the classic merge-intervals pass with one twist: on integers, `[1, 1]` and `[2, 2]` already form a block, so two intervals join when the next start is at most `lastEnd + 1`. After merging, neighbouring blocks are separated by at least one free integer, so each block can be cut on its own: the free window removes a middle part, leaving at most a left piece `[a, freeStart - 1]` (when `a < freeStart`) and a right piece `[freeEnd + 1, b]` (when `b > freeEnd`), each clipped to the block. Pieces of different blocks never touch, and the two pieces of one block are separated by the window, so the output is already minimal and sorted.

## Steps

1. Sort intervals by start.
2. Merge: extend the last block when `start ≤ lastEnd + 1`, otherwise open a new one.
3. For each block `[a, b]`: emit `[a, min(b, freeStart - 1)]` if `a < freeStart`; emit `[max(a, freeEnd + 1), b]` if `b > freeEnd`.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the merged list.
