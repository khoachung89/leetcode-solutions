# 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may overwrite at most one element with any integer you like. Return the greatest length of a contiguous non-decreasing subarray you can get.

## Idea

Precompute two run lengths:

- `left[i]`: length of the longest non-decreasing subarray ending at `i`;
- `right[i]`: length of the longest one starting at `i`.

If the replaced cell is `i`, the best subarray through it is one of:

- the run ending at `i - 1` plus the cell `i` (set `nums[i]` to a huge value): `left[i-1] + 1`;
- the cell `i` plus the run starting at `i + 1` (set it to a tiny value): `right[i+1] + 1`;
- both runs joined through `i`, possible only when `nums[i-1] <= nums[i+1]` (set `nums[i] = nums[i-1]`): `left[i-1] + 1 + right[i+1]`.

Not replacing anything gives `max(left)`. Because the new value is unrestricted, these cases cover everything. With `n <= 2` the whole array always works.

## Steps

1. Build `left` from the left and `right` from the right.
2. Start with `best = max(left)`.
3. For every `i`, try the three candidates above where the neighbours exist.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
