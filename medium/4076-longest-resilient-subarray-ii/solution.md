# 4076. Longest Resilient Subarray II

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/longest-resilient-subarray-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the longest contiguous piece of `nums` such that, whichever single element you drop from it, the rest adds up to a multiple of `k`.

## Idea
Let the piece have sum `S`. Dropping `x` leaves `S - x`, so every element must satisfy `x ≡ S (mod k)`: all elements share one residue `r`. Then `S ≡ L·r`, and the condition becomes `(L - 1)·r ≡ 0 (mod k)`, i.e. `L - 1` is a multiple of `step = k / gcd(r, k)` (for `r = 0`, `step = 1`). So split the array into maximal runs of equal residue; inside a run of length `m` the best length is the largest `L ≤ m` with `L ≡ 1 (mod step)`, namely `1 + ⌊(m-1)/step⌋·step`. Any shorter window inside the run is just as good as any other of the same length, so the run length is all that matters.

## Steps
1. Walk the array, cutting it into maximal runs where `nums[i] % k` stays the same.
2. For a run of length `m` with residue `r`, compute `step = k / gcd(r, k)` and the candidate `1 + ⌊(m-1)/step⌋·step`.
3. Return the largest candidate (at least 1).

## Complexity
- **Time:** O(n log k) (one gcd per run).
- **Space:** O(1).
