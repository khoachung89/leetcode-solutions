# 2121. Intervals Between Identical Elements

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/intervals-between-identical-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every position of an array, add up the distances (differences of indices) from that position to every other position holding the same value, and return these sums.

## Idea

Only positions with equal values interact, so first group the indices by value; each group is already sorted because we collect it left to right. Within a group `p_0 < p_1 < ... < p_{c-1}`, the answer for `p_k` is

- left part: `sum over j < k of (p_k - p_j) = k · p_k - (p_0 + ... + p_{k-1})`
- right part: `sum over j > k of (p_j - p_k) = (p_{k+1} + ... + p_{c-1}) - (c - k - 1) · p_k`

A running prefix sum of the group's indices gives both parts in O(1), so each group is handled in linear time instead of quadratic. The sums can exceed 32-bit range (many equal values), so C# uses `long`.

## Steps

1. Map each value to the list of its indices.
2. For each list, compute its total and walk it with a running sum `before` of the indices already passed.
3. For index `p_k`, set `answer[p_k] = (k · p_k - before) + ((total - before - p_k) - (c - k - 1) · p_k)`, then add `p_k` to `before`.

## Complexity

- **Time:** O(n), every index is grouped once and visited once.
- **Space:** O(n) for the groups.
