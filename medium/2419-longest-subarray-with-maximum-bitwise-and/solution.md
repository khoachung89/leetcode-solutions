# 2419. Longest Subarray With Maximum Bitwise AND

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all non-empty contiguous subarrays, find the largest value their bitwise AND can take, then return the length of the longest subarray whose AND equals that value.

## Idea

ANDing in another number can only switch bits off, so the AND of a subarray is at most its smallest element and never exceeds any single element. Hence no subarray beats the single element `max(nums)`: the best AND is exactly the maximum `M`. A subarray reaches `M` only if every element in it equals `M` (any other element is either smaller, or equal-sized but with different bits, and would pull the AND below `M`). So the answer is the longest run of consecutive copies of `M`.

## Steps

1. Find `M = max(nums)`.
2. Scan the array, counting the current run of elements equal to `M` (reset to 0 on any other value).
3. Return the longest run seen.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
