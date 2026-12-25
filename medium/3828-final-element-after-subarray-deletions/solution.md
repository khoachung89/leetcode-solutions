# 3828. Final Element After Subarray Deletions

**Difficulty:** Medium · **Tags:** Array, Math, Brainteaser, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/final-element-after-subarray-deletions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately delete a contiguous block that is shorter than the whole array, until one element is left. The first player wants that last element as large as possible, the second as small as possible. Find the result of optimal play.

## Idea

Look at the two ends of the original array.

- **Lower bound.** On her first move the first player may delete everything except `nums[0]`, or everything except `nums[n-1]`. Either ends the game at once, so she gets at least `max(nums[0], nums[n-1])`.
- **Upper bound.** A single deleted block cannot contain both ends (it would have to be the whole array). So whatever she leaves still starts with `nums[0]` or still ends with `nums[n-1]`. The second player can then delete everything except the smaller of the two current ends, which is at most that original end, hence at most `max(nums[0], nums[n-1])`.

Both bounds match, so the answer is `max(nums[0], nums[n-1])` (with `n = 1` it is the only element). A brute-force minimax over all small arrays agrees.

## Steps

1. Return `max(nums[0], nums[n - 1])`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
