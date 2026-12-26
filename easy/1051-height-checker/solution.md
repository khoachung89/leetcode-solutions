# 1051. Height Checker

**Difficulty:** Easy · **Tags:** Array, Sorting, Counting Sort, Bubble Sort · [Problem on LeetCode](https://leetcode.com/problems/height-checker/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Students stand in a line with given heights. Count how many positions hold a different height than they would if the line were sorted in non-decreasing order.

## Idea

The answer is simply the number of indexes where the array differs from its sorted copy. Sorting costs O(n log n), but heights are small integers (1 to 100), so a counting sort produces the sorted order in linear time. We do not even need to build the sorted array: we walk the counts in increasing order alongside the original line and compare as we go.

## Steps

1. Count how many students have each height `0..100`.
2. Keep a pointer `expected` to the smallest height whose count is still positive.
3. For each height `h` of the line in order: move `expected` up past exhausted heights, compare `h` with `expected` (count a mismatch if different), then use up one copy of `expected`.
4. Return the number of mismatches.

## Complexity

- **Time:** O(n + K) with `K = 101` possible heights.
- **Space:** O(K) for the counts.
