# 80. Remove Duplicates from Sorted Array II

**Difficulty:** Medium · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted array may contain long runs of equal values. Rearrange it in place so that each value appears at most twice in the first `k` slots, keeping the original order, and return `k`. Slots after `k` do not matter.

## Idea

This extends [26. Remove Duplicates from Sorted Array](../../easy/0026-remove-duplicates-from-sorted-array/solution.md) with a **read** pointer that visits every element and a **write** pointer `k` that ends the kept prefix.

Because the array is sorted, the kept prefix is sorted too. A new value `x` would be a third copy exactly when the value two slots before the write position, `nums[k - 2]`, already equals `x` (then `nums[k - 1]` equals `x` as well). So keep `x` unless `nums[k - 2] == x`. The first two elements are always kept.

The same rule with `k - m` allows at most `m` copies of each value.

## Steps

1. `k = 0`.
2. For each `x` in `nums`: if `k < 2` or `x != nums[k - 2]`, write `nums[k] = x` and increment `k`.
3. Return `k`.

The write pointer never passes the read pointer, so no unread value is overwritten.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
