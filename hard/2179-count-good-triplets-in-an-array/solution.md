# 2179. Count Good Triplets in an Array

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/count-good-triplets-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays hold the same permutation of `0..n-1` in different orders. Count the sets of three values that appear in the same relative order in both arrays.

## Idea

Fix the **middle** value `v` of a triplet. Every value that comes before `v` in both arrays can be the first element, every value that comes after `v` in both arrays can be the third, and the two choices are independent, so `v` contributes `left * right`.

Walk `nums1` from left to right and let `p` be the position of the current value in `nums2`. The values already walked are exactly the ones before it in `nums1`. A Fenwick tree over `nums2` positions, with a 1 at each position already walked, gives `left` = how many of them sit before `p` in `nums2`. Then:

- values after `p` in `nums2`: `n - 1 - p`;
- of those, already walked (so before in `nums1`): `j - left`;
- so `right = (n - 1 - p) - (j - left)`.

## Steps

1. Record `pos2[value]`, the index of each value in `nums2`.
2. For `j = 0..n-1`: `p = pos2[nums1[j]]`, `left = prefix(p)`, `right = (n - 1 - p) - (j - left)`, add `left * right` to the answer, then mark `p` in the tree.
3. Return the sum (it can exceed 32 bits; C# uses `long`).

## Complexity

- **Time:** O(n log n), one Fenwick query and one update per element.
- **Space:** O(n) for `pos2` and the tree.
