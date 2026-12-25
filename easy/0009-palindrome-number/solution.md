# 9. Palindrome Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/palindrome-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an integer reads the same from left to right as from right to left, ideally without turning it into a string.

## Idea

Reversing the whole number could overflow, and is more work than needed. Instead, reverse only the **last half** of the digits and compare it with the first half that remains. Peel digits off the end of `x` and push them onto `reversedHalf` until `reversedHalf` is at least as large as what is left of `x`; at that point we have reached the middle.

Two quick rejections first: a negative number has a `-` only on the left, and a number ending in `0` would need to start with `0`, which only `0` itself does.

## Steps

1. If `x < 0`, or `x` ends in 0 and is not 0, return false.
2. `reversedHalf = 0`. While `x > reversedHalf`: `reversedHalf = reversedHalf * 10 + x % 10`, `x = x / 10`.
3. Return true if `x == reversedHalf` (even number of digits) or `x == reversedHalf / 10` (odd number of digits; the middle digit sits at the end of `reversedHalf` and does not matter).

Example: `12321` → `x = 12`, `reversedHalf = 123`; `123 / 10 = 12`, so it is a palindrome.

## Complexity

- **Time:** O(log₁₀ x), we touch half of the digits.
- **Space:** O(1).
