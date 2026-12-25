# 2831. Find the Longest Equal Subarray

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-the-longest-equal-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may delete at most `k` elements from the array. After that, find the longest run of consecutive elements that are all the same value.

## Idea

Fix the value `v` that the final run will consist of. The run comes from a stretch of the original array that starts and ends at copies of `v`; everything inside that is not `v` must be deleted. If the copies of `v` sit at indices `pos[0] < pos[1] < ...`, then choosing copies `left..right` costs `pos[right] - pos[left] - (right - left)` deletions and yields `right - left + 1` equal elements. The cost only grows as `right` grows or `left` shrinks, so a sliding window over each value's index list finds the best window in linear time. Each index belongs to exactly one list, so the total work is O(n).

## Steps

1. Group the indices of the array by value.
2. For every list `pos`, slide `right` forward; while the window `left..right` needs more than `k` deletions, move `left` forward.
3. Track the largest window size `right - left + 1`.
4. Return it.

## Complexity

- **Time:** O(n): every index enters and leaves one window once.
- **Space:** O(n) for the index lists.
