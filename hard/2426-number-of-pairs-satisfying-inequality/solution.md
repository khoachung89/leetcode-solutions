# 2426. Number of Pairs Satisfying Inequality

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two arrays of the same length and an integer `diff`, count index pairs `i < j` for which `nums1[i] - nums1[j] <= nums2[i] - nums2[j] + diff`.

## Idea

Move all terms with index `i` to one side and all with `j` to the other: `nums1[i] - nums2[i] <= nums1[j] - nums2[j] + diff`. With `d[k] = nums1[k] - nums2[k]` this is simply `d[i] <= d[j] + diff`. The two arrays have collapsed into one, and the task is the classic "for each `j`, count earlier values at most some bound".

Values are small (`|d| <= 2 * 10^4`), so a Fenwick tree indexed by value works directly: scan `j` from left to right, ask how many stored values are `<= d[j] + diff` (clamping the bound to the value range), then insert `d[j]`. A merge-sort count or a sorted list with binary search are alternatives. The count can reach about `n^2 / 2 = 5 * 10^9`, so it needs a 64-bit result.

## Steps

1. Create a Fenwick tree over the values `-20000..20000` (shift by `20001` to get 1-based indexes).
2. For each `j`: compute `d = nums1[j] - nums2[j]` and `q = min(d + diff, 20000)`.
3. If `q >= -20000`, add the prefix count up to `q` to the answer.
4. Insert `d` into the tree.
5. Return the answer.

## Complexity

- **Time:** O(n log V) with V = 40001 possible values.
- **Space:** O(V) for the tree.
