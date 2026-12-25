# 3447. Assign Elements to Groups with Constraints

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/assign-elements-to-groups-with-constraints/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every group size, give the smallest index of an element that divides it, or `-1` if no element does. Elements may be reused.

## Idea

Checking every element for every group is too slow. Go the other way, like a sieve: walk the elements in index order and, for each value seen for the first time, mark all its multiples up to the largest group that have no owner yet. Because indices are processed in increasing order, the first mark on a number is its smallest dividing index. Duplicate values are skipped (their earlier copy already marked everything), and the total work is the harmonic sum `M/1 + M/2 + ...`.

## Steps

1. `M = max(groups)`, `owner[0..M] = -1`.
2. For each element `e` at index `j` (skip if `e > M` or already seen): for `m = e, 2e, ... <= M`, set `owner[m] = j` if still `-1`.
3. Answer `owner[g]` for each group.

## Complexity

- **Time:** O(M log M + n + |elements|).
- **Space:** O(M).
