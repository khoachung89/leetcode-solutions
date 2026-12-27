# 2566. Maximum Difference by Remapping a Digit

**Difficulty:** Easy · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may pick one decimal digit and replace every occurrence of it in a number with another digit (leading zeros are allowed in the result). Return the largest value you can make minus the smallest value you can make, where the two choices are independent.

## Idea

A number's size is decided by its most significant digits, so be greedy from the left:

- **Maximum:** find the first digit that is not already 9 and map that digit to 9. Changing any later digit instead would leave a higher position unimproved. If all digits are 9, nothing can grow.
- **Minimum:** the leading digit is never 0, so map the leading digit to 0. That zeroes the most significant position (and every other copy of that digit).

## Steps

1. Convert the number to a string `s`.
2. `hi` = `s` with every copy of its first non-9 digit replaced by `9` (or `s` itself if there is none).
3. `lo` = `s` with every copy of `s[0]` replaced by `0`.
4. Return `int(hi) - int(lo)`.

## Complexity

- **Time:** O(d), where d is the number of digits.
- **Space:** O(d) for the strings.
