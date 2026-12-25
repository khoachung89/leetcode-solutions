# 3941. Password Strength

**Difficulty:** Medium · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/password-strength/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Score a password by its distinct characters: each distinct lowercase letter is worth 1, uppercase 2, digit 3 and each of the special characters `!@#$` 5. Repeats add nothing.

## Idea
Only the set of distinct characters matters, so put the characters into a hash set and add each one's weight by its class. At most 26 + 26 + 10 + 4 = 66 distinct characters can occur.

## Steps
1. Build the set of characters of the password.
2. For each one add 1, 2, 3 or 5 depending on whether it is lowercase, uppercase, a digit or a special character.

## Complexity
- **Time:** O(n) to build the set.
- **Space:** O(1): the set holds at most 66 characters.
