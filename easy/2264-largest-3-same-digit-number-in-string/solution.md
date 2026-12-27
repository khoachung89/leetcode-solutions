# 2264. Largest 3-Same-Digit Number in String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/largest-3-same-digit-number-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all length-3 substrings of a digit string that consist of one repeated digit, return the largest one as a string, or an empty string if there is none.

## Idea

Slide a window of three characters across the string and check whether all three match. All candidates have the same length, so the biggest one is simply the one with the biggest digit (string comparison gives the same order). Note that `"000"` is a valid answer and must not be confused with "nothing found".

## Steps

1. For every `i` with `i + 2 < n`, check `num[i] == num[i+1] == num[i+2]`.
2. Keep the largest digit seen in such a window.
3. Return that digit three times, or `""` if no window matched.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
