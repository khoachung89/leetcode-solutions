# 3908. Valid Digit Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/valid-digit-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given a number `n` and a digit `x`, decide whether `x` appears somewhere in `n` but is not its leading digit.

## Idea
Write `n` in decimal. The two conditions are then a "contains" test and a look at the first character. Note that `n = 0` is written as `"0"`, so with `x = 0` it starts with `x` and is not valid.

## Steps
1. Convert `n` and `x` to strings.
2. Return true when the string of `n` contains `x` and its first character is not `x`.

## Complexity
- **Time:** O(d) for `d` digits.
- **Space:** O(d).
