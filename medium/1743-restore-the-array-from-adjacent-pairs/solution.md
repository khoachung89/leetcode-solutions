# 1743. Restore the Array From Adjacent Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of distinct integers was cut into all its pairs of neighbours, given in any order and with each pair in any orientation. Rebuild the array (either direction is fine).

## Idea

Treat each value as a node and each pair as an edge. Because the values are distinct, the result is a simple path: the two ends have one neighbour and every inner value has two. Start at an end and keep stepping to the neighbour you did not just come from.

## Steps

1. Build a map from each value to the list of its neighbours.
2. Pick any value whose list has length 1: an end of the array.
3. Repeat `n - 1` times: append the neighbour of the current value that differs from the previous value, then move to it.

Distinct values make the "not the previous value" test safe.

## Complexity

- **Time:** O(n) expected, with hash-map operations O(1) on average.
- **Space:** O(n) for the map.
