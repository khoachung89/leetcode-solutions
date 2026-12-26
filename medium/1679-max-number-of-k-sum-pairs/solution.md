# 1679. Max Number of K-Sum Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/max-number-of-k-sum-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may repeatedly remove two entries whose values add up to `k`. Count the largest number of such removals.

## Idea

Pairing greedily is optimal: each value `x` can only ever pair with `k - x`, so the values split into independent "partner classes", and within a class `{x, k - x}` the best we can do is `min(count[x], count[k - x])` pairs (or `count[x] / 2` when `x == k - x`). A single pass that pairs every new element with a waiting partner whenever one exists reaches exactly that count.

## Steps

1. Keep a map `waiting` from value to the number of copies not yet paired.
2. For each `x`, if `waiting[k - x] > 0`, decrement it and count one operation.
3. Otherwise add `x` to `waiting`.
4. Return the count.

Sorting and moving two pointers inward gives the same answer with O(1) extra space but O(n log n) time.

## Complexity

- **Time:** O(n) on average.
- **Space:** O(n) for the map.
