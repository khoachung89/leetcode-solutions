# 2771. Longest Non-decreasing Subarray From Two Arrays

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a third array by taking, at every index, either the value of the first array or the value of the second. Choose so that the longest non-decreasing contiguous run in the built array is as long as possible, and return that length.

## Idea

Whether a run can be extended at index `i` depends only on the value picked at `i - 1`, and there are just two choices there. So keep two numbers: `end1` is the longest non-decreasing run ending at `i` that picks `nums1[i]`, and `end2` the same for `nums2[i]`. Each one extends whichever of the previous two runs ends with a value no larger than the new value, or starts over at 1.

## Steps

1. `end1 = end2 = best = 1`.
2. For each `i` from 1:
   - `new1 = max(end1 + 1 if nums1[i-1] <= nums1[i] else 1, end2 + 1 if nums2[i-1] <= nums1[i] else 1)`.
   - `new2` the same with `nums2[i]` as the new value.
   - Store them and update `best`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
