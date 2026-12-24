# 125. Valid Palindrome

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/valid-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string reads the same forwards and backwards once you ignore letter case and throw away every character that is not a letter or a digit.

## Idea

There is no need to build the cleaned-up string. Put one pointer at each end and walk them toward each other. A pointer sitting on a character that does not count simply moves on; when both sit on letters or digits, compare them case-insensitively. Any mismatch means it is not a palindrome. If the pointers meet without a mismatch, it is.

Note that digits count and are not case-folded: `"0P"` is not a palindrome. A string with no letters or digits at all is an empty palindrome, so the answer is true.

## Steps

1. Set `i = 0`, `j = len(s) - 1`.
2. While `i < j`:
   - if `s[i]` is not alphanumeric, move `i` right;
   - else if `s[j]` is not alphanumeric, move `j` left;
   - else if their lowercase forms differ, return false;
   - else move both inward.
3. Return true.

## Complexity

- **Time:** O(n), each character is passed over once.
- **Space:** O(1), only two indices.
