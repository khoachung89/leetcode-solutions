# 3740. Minimum Distance Between Three Equal Elements I

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose three different indices that hold the same value. Their distance is the sum of the absolute differences of every pair of the three indices. Return the smallest such distance, or `-1` when no value occurs three times.

## Idea

Sort the three indices as `i < j < k`. Then `|i-j| + |j-k| + |k-i| = (j-i) + (k-j) + (k-i) = 2(k-i)`: the middle index does not matter at all. To make `k - i` small for a value, `i` and `k` should be two occurrences with exactly one occurrence between them, so it is enough to look at every window of three consecutive occurrences of each value.

## Steps

1. Group the indices by value (they come out in increasing order).
2. For each group and each `t >= 2`, try `2 * (idx[t] - idx[t-2])`.
3. Return the smallest candidate, or `-1` if there was none.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
