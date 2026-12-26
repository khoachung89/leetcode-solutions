# 665. Non-decreasing Array

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/non-decreasing-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array can be made non-decreasing by changing at most one element to any value.

## Idea

Scan for drops, places where `nums[i] < nums[i - 1]`. Two drops cannot both be fixed with one change, so a second drop means false. At the one drop there are two ways to fix it:

- **Lower** `nums[i - 1]` to `nums[i]`. This is the better choice because it keeps the values small for what follows, but it only works if `nums[i - 2] <= nums[i]` (or there is no `nums[i - 2]`).
- **Raise** `nums[i]` to `nums[i - 1]`. Needed when lowering would break the pair before; it makes the following elements face a higher bar.

The solution does not modify the input: it tracks `prev`, the value of the previous element after the fix. Lowering means `prev` becomes `nums[i]`; raising means `prev` stays the same.

Example: in `[3, 4, 2, 3]` the drop is at `2`; lowering `4` would break `3 <= 2`, so `2` is raised to `4`, and then `3 < 4` is a second drop: false.

## Steps

1. `prev = nums[0]`, `changed = false`.
2. For each `i >= 1`: if `nums[i] >= prev`, set `prev = nums[i]` and continue.
3. Otherwise, if `changed` is already true, return false; set `changed = true`.
4. If `i < 2` or `nums[i - 2] <= nums[i]`, set `prev = nums[i]` (lower the left value); else keep `prev` (raise the right value).
5. Return true.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
