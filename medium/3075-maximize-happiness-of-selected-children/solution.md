# 3075. Maximize Happiness of Selected Children

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-happiness-of-selected-children/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We pick `k` children one per turn. Each time a child is picked, every child still waiting loses one happiness point (but never drops below zero). Return the largest possible total happiness of the picked children.

## Idea

Whatever order we use, the child picked on turn `i` (0-based) has lost exactly `i` points, so it contributes `max(h - i, 0)`. The penalties `0, 1, ..., k-1` are fixed; to maximise the sum we should pair the smallest penalty with the largest value. So sort in descending order and take the first `k`. Once a contribution reaches zero, all later ones are zero too and we can stop.

## Steps

1. Sort the values in descending order.
2. For `i` from 0 to `k - 1`, add `h[i] - i` while it is positive.
3. Return the total (it can exceed 32 bits, so use a 64-bit integer).

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
