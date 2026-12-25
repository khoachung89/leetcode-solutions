# 4067. Longest Subarray With Restricted Pair Sums

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A subarray is good when no element in it equals the sum of two other elements at different positions of the same subarray. Return the length of the longest good subarray.

## Idea
Being good is inherited by every smaller subarray, so a sliding window works: grow the right end, and shrink from the left while the window is bad. The difficulty is knowing quickly whether the window is bad.

All values are positive and at most 500, so a triple is just a statement about **values**: for some `a <= b` with `a + b <= max`, the window holds `a` and `b` (two copies when `a == b`) and also `a + b`. The three positions are automatically distinct because `a + b` is larger than both. Keep `bad` = the number of such value pairs that are currently realised. When the count of one value `v` changes, only pairs that mention `v` can change status: pairs `(a, v)` where `v` is an addend, and pairs `(a, v - a)` where `v` is the sum. Subtract their contribution before the change and add it back after. That is O(max) work per update.

## Steps
1. `cnt[v]` counts values in the window; `bad` counts realised value pairs.
2. To add or remove `v`: `bad -= touching(v)`, update `cnt[v]`, `bad += touching(v)`.
3. For each right end, add `nums[right]`; while `bad > 0`, remove `nums[left]` and move `left`.
4. Track the largest window.

## Complexity
- **Time:** O(n * V), with `V = max(nums) <= 500`: each element enters and leaves the window once.
- **Space:** O(V).
