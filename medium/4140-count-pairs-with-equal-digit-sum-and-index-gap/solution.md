# 4140. Count Pairs With Equal Digit Sum and Index Gap

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index pairs `i < j` that are at least `d` apart and whose numbers have the same sum of decimal digits.

## Idea

Fix the right index `j`. The allowed partners are exactly the indices `0..j-d`, a prefix that grows by one index each time `j` moves right. Keep a counter of digit sums over that prefix: when `j` arrives, first add index `j - d` to the counter (if it exists), then the number of partners is the counter's value at the digit sum of `nums[j]`.

Digit sums of numbers up to `10^9` are at most 81, so a small array works as the counter. The answer can exceed 32 bits (up to about `5 · 10^9`), so it is a 64-bit value.

## Steps

1. Compute the digit sum of every element.
2. For `j = 0..n-1`: if `j >= d`, increment `count[sum[j - d]]`; add `count[sum[j]]` to the answer.

## Complexity

- **Time:** O(n · digits) = O(n).
- **Space:** O(n) for the digit sums (O(1) if computed on the fly).
