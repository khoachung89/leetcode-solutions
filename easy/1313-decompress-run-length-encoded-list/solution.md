# 1313. Decompress Run-Length Encoded List

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/decompress-run-length-encoded-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The input lists pairs `(freq, val)` one after another. Rebuild the original list, in which each `val` appears `freq` times in a row, keeping the pairs' order.

## Idea

There is nothing to search for: read the array two items at a time and append each value as many times as its count says. The output length is the sum of the counts, so the work is proportional to the output.

## Steps

1. For `k = 0, 2, 4, ...`: let `freq = nums[k]`, `val = nums[k + 1]`.
2. Append `val` to the result `freq` times.
3. Return the result.

## Complexity

- **Time:** O(n + m), where `m` is the output length (the sum of the counts).
- **Space:** O(m) for the output.
