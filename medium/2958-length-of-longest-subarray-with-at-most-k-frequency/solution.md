# 2958. Length of Longest Subarray With at Most K Frequency

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest contiguous subarray in which no value occurs more than `k` times.

## Idea

If a window is valid, every smaller window inside it is valid too, so a sliding window works. Extend the right end; the only count that can exceed `k` is that of the element just added, so shrink from the left until it is back to `k`. Record the largest window seen.

## Steps

1. Keep a frequency map and a left pointer.
2. For each right index, add `nums[right]`; while its count exceeds `k`, remove `nums[left]` and advance `left`.
3. Update the best length with `right - left + 1`.

## Complexity

- **Time:** O(n): each index enters and leaves the window at most once.
- **Space:** O(n) for the frequency map.
