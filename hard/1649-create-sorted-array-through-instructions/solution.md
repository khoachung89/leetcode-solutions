# 1649. Create Sorted Array through Instructions

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/create-sorted-array-through-instructions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Numbers are inserted one by one into a sorted container. Inserting a number costs the smaller of two counts: how many numbers already present are strictly smaller, and how many are strictly larger. Return the total cost modulo 1e9+7.

## Idea
The container itself never needs to exist; only the two counts do. Both come from one question, "how many inserted values are at most `v`?", asked for `v = x - 1` and `v = x`. Values are small positive integers (up to 1e5), so a Fenwick tree (binary indexed tree) indexed by value answers that prefix count and records an insertion in O(log M) each.

## Steps
1. Build a Fenwick tree of size `max(instructions)`.
2. For the `i`-th number `x` (0-based, so `i` numbers are already in):
   - `less = prefix(x - 1)`
   - `greater = i - prefix(x)` (everything that is not `<= x`)
   - add `min(less, greater)` to the cost, then insert `x`.
3. Return the cost modulo 1e9+7.

## Complexity
- **Time:** O(n log M), where `M` is the largest value.
- **Space:** O(M) for the tree.
