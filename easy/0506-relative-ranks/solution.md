# 506. Relative Ranks

**Difficulty:** Easy · **Tags:** Array, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/relative-ranks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each athlete has a distinct score. Return, for every athlete in the original order, their place: the top three get the strings "Gold Medal", "Silver Medal" and "Bronze Medal", everyone else gets their place number as a string.

## Idea

Sorting the scores tells us the places, but loses who each score belongs to. Sorting the **indices** by score (highest first) keeps both: the `p`-th index in that order is the athlete in place `p + 1`, and we can write the label straight to `result[index]`.

A max-heap would give the same order one athlete at a time; a single sort is simpler and has the same cost.

## Steps

1. Build the list of indices `0..n-1` and sort it by score, descending.
2. Walk the sorted list; for position `p` and athlete `i`, set `result[i]` to the medal name when `p < 3`, else to `str(p + 1)`.
3. Return `result`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the index order and the result.
