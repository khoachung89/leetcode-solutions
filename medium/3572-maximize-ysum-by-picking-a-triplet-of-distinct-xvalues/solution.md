# 3572. Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick three indexes whose `x` values are pairwise different and make the sum of their `y` values as large as possible; return -1 if three different `x` values do not exist.

## Idea

Two picks with the same `x` are never allowed together, so for each `x` value only its best `y` matters. After collapsing to "best `y` per distinct `x`", the answer is simply the sum of the three largest of those values.

## Steps

1. Build a map from `x` value to the largest `y` seen with it.
2. If the map has fewer than three keys, return -1.
3. Sort the map's values in decreasing order (or keep the top three) and add the first three.

## Complexity

- **Time:** O(n + d log d) where d is the number of distinct `x` values (O(n) with a top-three scan).
- **Space:** O(d).
