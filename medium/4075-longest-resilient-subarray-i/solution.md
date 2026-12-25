# 4075. Longest Resilient Subarray I

**Difficulty:** Medium · **Tags:** none listed yet · [Problem on LeetCode](https://leetcode.com/problems/longest-resilient-subarray-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A subarray is resilient when removing any single element leaves a sum divisible by `k`. Return the length of the longest resilient subarray (a single element always counts).

## Idea
If the subarray sum is `S`, removing `x` leaves `S - x`, so every element must satisfy `x == S (mod k)`. Hence all elements share one residue `r`, and then `S == L * r`, so the condition becomes `(L - 1) * r == 0 (mod k)`.

So only maximal runs of equal residue matter. Inside a run with residue `r`, `L - 1` must be a multiple of `step = k / gcd(r, k)` (which is 1 when `r = 0`). The longest usable length in a run of length `R` is `1 + step * floor((R - 1) / step)`; any window of that length inside the run works.

## Steps
1. Split the array into maximal runs of equal `nums[i] mod k`.
2. For each run, compute `step` and the longest valid length.
3. Return the maximum (at least 1).

## Complexity
- **Time:** O(n log k).
- **Space:** O(1).
