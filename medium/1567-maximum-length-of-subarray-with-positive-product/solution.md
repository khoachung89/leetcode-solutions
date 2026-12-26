# 1567. Maximum Length of Subarray With Positive Product

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest contiguous stretch of the array whose product is strictly positive.

## Idea

Only the sign matters, never the magnitude. For each position keep two numbers: the longest subarray ending there with a positive product (`pos`) and with a negative product (`neg`). A positive element extends both; a negative one swaps them (a negative run times a negative becomes positive); a zero kills every subarray through it.

## Steps

1. Start with `pos = neg = 0`.
2. For a zero, reset both to 0.
3. For a positive `x`: `pos += 1`, and `neg += 1` only if `neg > 0` (there must be a negative run to extend).
4. For a negative `x`: new `pos = neg + 1` if `neg > 0` else 0; new `neg = old pos + 1`.
5. Track the maximum `pos`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
