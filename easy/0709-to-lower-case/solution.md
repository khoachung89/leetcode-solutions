# 709. To Lower Case

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/to-lower-case/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return a copy of a printable-ASCII string in which every uppercase letter has been turned into its lowercase form; all other characters stay as they are.

## Idea

In ASCII the uppercase letters `A`..`Z` (65..90) and the lowercase letters `a`..`z` (97..122) are two parallel runs exactly 32 apart. So a character in the uppercase range becomes lowercase by adding 32, and anything outside that range is left alone. (The built-in `lower()` would work too; doing it by hand shows the idea.)

## Steps

1. Walk the string character by character.
2. If the character lies between `A` and `Z`, add 32 to its code.
3. Append the (possibly changed) character to the result.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the new string.
