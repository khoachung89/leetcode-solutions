# 2499. Minimum Total Cost to Make Arrays Unequal

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may swap any two entries of `nums1`, paying the sum of their two indexes. Make `nums1[i] != nums2[i]` at every index for the smallest total cost, or return -1 if it cannot be done.

## Idea

Call an index a clash if the two arrays agree there. Every clash must take part in at least one swap, so it costs at least its own index. A swap that touches several indexes can be rerouted through index 0 (a chain of swaps with index 0 costs exactly the sum of the other indexes involved), so the cost is just the sum of the indexes that move.

The clashing values can be shuffled among themselves unless one value `x` fills more than half of the clash slots: then some copies of `x` must go to outside indexes. An outside index `j` can help only if neither `nums1[j]` nor `nums2[j]` is `x`. We need `2·freq(x) - clashes` such helpers, and the cheapest choice is the smallest qualifying indexes.

## Steps

1. Sum the indexes of all clashes, count them, and count each clashing value.
2. Find the most frequent clashing value `x` with frequency `f`.
3. Let `need = 2f - clashes`. Scan indexes from 0: a non-clash index with `nums1[j] != x` and `nums2[j] != x` is added to the cost and lowers `need` by one, until `need <= 0`.
4. If `need` is still positive, return -1; otherwise return the cost (64-bit).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
