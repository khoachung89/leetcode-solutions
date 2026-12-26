# 447. Number of Boomerangs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/number-of-boomerangs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct points in the plane, count ordered triples `(i, j, k)` where point `i` is exactly as far from `j` as from `k`. Order matters, so `(i, j, k)` and `(i, k, j)` are different.

## Idea

Fix the middle point `i` (the "anchor"). The triples with that anchor are just ordered pairs of other points sharing a distance to it. If `c` points are at the same distance, they form `c * (c - 1)` ordered pairs. So for each anchor, group the other points by distance with a hash map and sum `c * (c - 1)` over the groups.

Comparing squared distances avoids square roots and floating point. The anchor itself lands in the distance-0 group alone (points are distinct), contributing `1 * 0 = 0`, so it needs no special case.

## Steps

1. For each point `a`: build a map from squared distance to how many points are at that distance from `a`.
2. Add `c * (c - 1)` for every count `c` in the map.
3. Return the sum over all anchors.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) for the map of one anchor.
