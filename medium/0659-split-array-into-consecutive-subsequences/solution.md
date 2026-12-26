# 659. Split Array into Consecutive Subsequences

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/split-array-into-consecutive-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sorted array, decide whether every element can be put into some run of consecutive integers (each step +1), where every run has length at least 3.

## Idea

Go through the values in order and decide where each one goes, greedily:

1. **Extend first.** If some run ends at `x - 1`, append `x` to it. Extending never hurts: a run that is already long enough stays valid, and a new run started at `x` would need `x + 1` and `x + 2` anyway.
2. **Otherwise start a run, and complete it at once.** A new run must reach length 3, so take `x`, `x + 1` and `x + 2` immediately (from the values not used yet). If either is missing, there is no valid split.

Two hash maps make this O(1) per value: `left[v]`, how many copies of `v` are not yet placed, and `ends[v]`, how many runs of length at least 3 currently end at `v`. When a value is reached whose copies were all used up by earlier runs, skip it.

## Steps

1. Count every value into `left`.
2. For each `x` in order: skip it if `left[x] == 0`; else take one copy.
3. If `ends[x - 1] > 0`, move that run's end to `x`.
4. Else if `left[x + 1] > 0` and `left[x + 2] > 0`, use them and record a run ending at `x + 2`.
5. Else return false. After the loop return true.

## Complexity

- **Time:** O(n), constant work per element.
- **Space:** O(n) for the two maps.
