# 26. Remove Duplicates from Sorted Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array is sorted in non-decreasing order. Rearrange it in place so that its first `k` slots hold each distinct value once, in the original order, and return `k`. Whatever is left after position `k` does not matter.

## Idea

Because the array is sorted, equal values sit next to each other, so a value is "new" exactly when it differs from the last value we kept. Use two indices over the same array:

- a **read** pointer `i` that visits every element, and
- a **write** pointer `k` that marks the end of the deduplicated prefix.

When `nums[i]` differs from `nums[k - 1]` (the last kept value), copy it to `nums[k]` and grow the prefix. The write pointer never passes the read pointer, so we never overwrite a value we still need to read.

## Steps

1. The first element is always kept: `k = 1` (the array has at least one element).
2. For `i` from 1 to the end: if `nums[i] != nums[k - 1]`, set `nums[k] = nums[i]` and increment `k`.
3. Return `k`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
