# 680. Valid Palindrome II

**Difficulty:** Easy · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/valid-palindrome-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string can become a palindrome after deleting at most one character.

## Idea

Compare characters from both ends inward. While they match, they can stay. At the first mismatch, one of these two characters has to be the deleted one, since every pair outside already matches. So we try both options: skip the left character or skip the right one, and check whether the remaining middle part is a palindrome. Only one deletion is allowed, so these checks never branch again.

## Steps

1. Move `i` from the start and `j` from the end while `s[i] == s[j]`.
2. At the first mismatch, return whether `s[i+1..j]` or `s[i..j-1]` is a palindrome.
3. If the pointers meet without a mismatch, return true.

## Complexity

- **Time:** O(n): at most two extra linear checks.
- **Space:** O(1).
