# 1574. Shortest Subarray to be Removed to Make Array Sorted

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete one contiguous block (possibly empty) so that what remains is non-decreasing, and return the smallest possible block length.

## Idea

What remains is a prefix plus a suffix. The prefix must be part of the longest non-decreasing prefix `arr[0..left]`, and the suffix part of the longest non-decreasing suffix `arr[right..]`. If the whole array is sorted the answer is 0. Otherwise try keeping only the prefix (`n - left - 1` removed) or only the suffix (`right` removed), and then join the two: for each `i` in the prefix, the suffix may start at the first `j >= right` with `arr[j] >= arr[i]`. As `i` grows, `arr[i]` does not decrease, so `j` only moves right: a two-pointer sweep.

## Steps

1. Extend `left` while `arr[left] <= arr[left + 1]`; if it reaches the end, return 0.
2. Move `right` down while `arr[right - 1] <= arr[right]`.
3. `best = min(n - left - 1, right)`.
4. With `j = right`, for `i = 0..left`: advance `j` while `arr[j] < arr[i]`, then `best = min(best, j - i - 1)`.

## Complexity

- **Time:** O(n), each pointer moves at most n steps.
- **Space:** O(1).
