# 3861. Minimum Capacity Box

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-capacity-box/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the boxes whose capacity is at least the item's size, find the one with the smallest capacity and return its index (the lowest index on ties), or `-1` if no box is big enough.

## Idea

This is a filtered minimum: skip boxes that are too small, and keep the index of the smallest capacity seen among the rest. Replacing the current best only on a strictly smaller capacity means that the first of several equal capacities is kept, which is the tie rule.

## Steps

1. `best = -1`.
2. For each index `i` with `capacity[i] >= itemSize`: if `best == -1` or `capacity[i] < capacity[best]`, set `best = i`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
