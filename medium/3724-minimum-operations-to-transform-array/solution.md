# 3724. Minimum Operations to Transform Array

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn `nums1` (length `n`) into `nums2` (length `n + 1`) using unit increments, unit decrements and appending a copy of an element to the end, each costing 1; return the minimum cost.

## Idea

Each of the first `n` positions must move from `nums1[i]` to `nums2[i]`, costing at least `|nums1[i] - nums2[i]|`, and exactly one append is needed. The appended copy can be taken from position `i` at any moment of its journey, so its value can be anything between `nums1[i]` and `nums2[i]` for free. It then needs `distance(target, [lo, hi])` more steps to reach `target = nums2[n]`, where that distance is 0 if the target lies in the interval. Take the cheapest position.

## Steps

1. Add `|nums1[i] - nums2[i]|` over all `i`, plus 1 for the append.
2. For each `i`, the extra cost is 0 if `target` lies between `nums1[i]` and `nums2[i]`, otherwise the smaller distance to either end.
3. Return the sum plus the minimum extra cost.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
