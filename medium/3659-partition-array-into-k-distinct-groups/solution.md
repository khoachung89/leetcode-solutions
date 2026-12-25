# 3659. Partition Array Into K-Distinct Groups

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/partition-array-into-k-distinct-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether every element can be placed into groups of exactly `k` elements each, with no group holding the same value twice.

## Idea

The number of groups is forced: `g = n / k`, which must be an integer. A value that appears `c` times needs `c` different groups, so `c <= g` is necessary. It is also sufficient: sort the elements so equal values sit together and deal them round-robin into the `g` groups; equal values land in consecutive, hence different, groups as long as there are at most `g` of them.

## Steps

1. If `n % k != 0`, return false.
2. Count each value; if any count exceeds `n / k`, return false.
3. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
