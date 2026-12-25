# 3388. Count Beautiful Splits in an Array

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-beautiful-splits-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to cut an array into three non-empty consecutive parts so that the first part is a prefix of the second, or the second part is a prefix of the third (or both).

## Idea

A split is two cut points `0 < i < j < n`: part 1 is `nums[0:i]`, part 2 `nums[i:j]`, part 3 `nums[j:]`. Both conditions are questions about the longest common prefix (LCP) of two suffixes:

- part 1 is a prefix of part 2 when `j - i >= i` and `lcp(0, i) >= i`;
- part 2 is a prefix of part 3 when `j - i <= n - j` and `lcp(i, j) >= j - i`.

`lcp(0, i)` for all `i` is the Z-function of the array, O(n). The table `lcp(i, j) = (nums[i] == nums[j]) ? lcp(i + 1, j + 1) + 1 : 0` fills from the bottom row up, and row `i` needs only row `i + 1`, so two rows of length `n + 1` suffice. For each `i` we build row `i`, then test every `j` with an OR of the two conditions, so a split satisfying both is counted once.

## Steps

1. Compute the Z-array `z` of `nums`.
2. For `i` from `n - 1` down to `1`: build `cur[j] = lcp(i, j)` from the previous row.
3. For every `j` in `i + 1 .. n - 1`, count it if `(z[i] >= i and j - i >= i)` or `(j - i <= n - j and cur[j] >= j - i)`.
4. Swap the rows and continue.

## Complexity

- **Time:** O(n²).
- **Space:** O(n).
