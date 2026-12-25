# 2962. Count Subarrays Where Max Element Appears at Least K Times

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Let `M` be the largest value of the whole array. Count the contiguous subarrays that contain `M` at least `k` times.

## Idea

The value `M` is fixed for the whole array, so the condition only depends on how many copies of `M` a subarray holds. That count grows when a subarray is extended, so the condition is monotone: if `nums[l..r]` is valid, so is `nums[l'..r]` for every `l' < l`.

For each right end, move a left pointer as far right as possible while the window still has at least `k` copies; afterwards `left` is the first start that is no longer valid, so exactly `left` starts (indices `0..left-1`) work for this right end.

## Steps

1. `mx = max(nums)`, `count = 0`, `left = 0`, `total = 0`.
2. For each `right`: if `nums[right] == mx`, increment `count`.
3. While `count >= k`: drop `nums[left]` from the window (decrement `count` if it is `mx`) and advance `left`.
4. Add `left` to `total`.
5. Return `total` (it can exceed 32 bits).

## Complexity

- **Time:** O(n), each pointer moves at most n times.
- **Space:** O(1).
