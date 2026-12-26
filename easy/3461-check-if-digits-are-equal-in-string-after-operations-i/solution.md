# 3461. Check If Digits Are Equal in String After Operations I

**Difficulty:** Easy · **Tags:** Math, String, Simulation, Combinatorics, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly replace the digit string by the last digits of the sums of neighbouring pairs, until two digits remain. Report whether those two digits are equal.

## Idea

The string is short, so simulate directly: each round shortens it by one digit. (The hard version, problem 3463, needs a closed formula.)

## Steps

1. Convert characters to digits.
2. While more than two digits remain, build the list of `(d[i] + d[i+1]) % 10`.
3. Compare the final two digits.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
