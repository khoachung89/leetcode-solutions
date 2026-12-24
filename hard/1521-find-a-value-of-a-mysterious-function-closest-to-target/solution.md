# 1521. Find a Value of a Mysterious Function Closest to Target

**Difficulty:** Hard · **Tags:** Array, Binary Search, Bit Manipulation, Segment Tree, Sparse Table · [Problem on LeetCode](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The "mysterious function" is the bitwise AND of a contiguous, non-empty subarray. Over all subarrays, return the smallest possible absolute difference between that AND and a given target.

## Idea
Fix the right end `r`. As the left end moves left, the AND can only lose bits, never gain them, so it takes at most about 20 different values (one per bit that can switch off, values are below 2^20 here, at most 31 in general). The set of AND values of subarrays ending at `r` is the set for `r - 1` with each value ANDed with `arr[r]`, plus `arr[r]` alone. Keep that small set while scanning and test every value in it against the target.

## Steps
1. Start with `best = |arr[0] - target|` and an empty set `ends`.
2. For each `x` in `arr`: replace `ends` by `{v & x for v in ends} ∪ {x}`.
3. For each `v` in `ends`, update `best = min(best, |v - target|)`.
4. Return `best`.

## Complexity
- **Time:** O(n · B) with B ≤ 31 the number of bits (about 20 for values up to 10^6), since the set never holds more than B + 1 values.
- **Space:** O(B) for the set.
