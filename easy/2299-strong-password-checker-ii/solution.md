# 2299. Strong Password Checker II

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/strong-password-checker-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a password is strong: long enough (at least 8 characters), containing at least one lowercase letter, one uppercase letter, one digit and one character from the set `!@#$%^&*()-+`, and never repeating the same character in two adjacent positions.

## Idea

All rules are local, so one left-to-right scan checks them all: four boolean flags record which categories have been seen, and comparing each character with the previous one catches an adjacent repeat immediately (we can stop early with `false`). The length rule is checked up front.

## Steps

1. If the length is below 8, return `false`.
2. Scan the characters. If one equals the previous character, return `false`.
3. Otherwise set the flag of its category: lowercase, uppercase, digit, or special (only if it is in the given set).
4. Return `true` only if all four flags are set.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
