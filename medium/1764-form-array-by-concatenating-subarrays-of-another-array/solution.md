# 1764. Form Array by Concatenating Subarrays of Another Array

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, String Matching, Knuth–Morris–Pratt Algorithm · [Problem on LeetCode](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether every group can be found as a contiguous block of `nums`, with the blocks appearing in the same order as the groups and never overlapping.

## Idea

Greedy works: for each group, take the **earliest** place (after the previous block) where it matches. Matching earlier never hurts, because it leaves more of `nums` for the groups that follow. So scan forward with a single pointer.

## Steps

1. Keep `pos`, the first index still free in `nums`.
2. For each group of length `k`, move `pos` forward until `nums[pos..pos+k-1]` equals the group, or until fewer than `k` elements remain (then return false).
3. After a match, set `pos += k` so the next group cannot overlap.
4. If all groups matched, return true.

## Complexity

- **Time:** O(n · m) in the worst case, where m is the longest group (each start position is tried once and compared for up to m elements). KMP per group would make it O(n + total group length).
- **Space:** O(1) extra (the Python slice comparison uses O(m) temporarily).
