# 3741. Minimum Distance Between Three Equal Elements II

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as part I, on arrays up to 10^5 long: among triples of distinct indices holding one value, minimise the sum of pairwise index differences, or return `-1` if no value appears three times.

## Idea

For sorted indices `i < j < k` the sum of pairwise distances equals `2(k - i)`; the middle index cancels out. For a fixed `k`, the best `i` is the closest one that still leaves room for a middle index, which is the second most recent earlier occurrence of the value. So a single left-to-right pass that remembers the last two indices of each value is enough.

## Steps

1. Keep, for every value, its last two indices `older` and `newer`.
2. At index `i` with value `x`: if `x` already has two earlier indices, try `2 * (i - older)`.
3. Shift: `older = newer`, `newer = i`.
4. Return the best candidate or `-1`.

## Complexity

- **Time:** O(n) expected (hash map).
- **Space:** O(number of distinct values).
