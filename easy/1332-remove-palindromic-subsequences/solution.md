# 1332. Remove Palindromic Subsequences

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/remove-palindromic-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string made only of `'a'` and `'b'` is emptied by repeatedly deleting a palindromic **subsequence** (not necessarily contiguous). Return the fewest deletions needed.

## Idea

The trap is reading "subsequence" as "substring". A subsequence may skip characters, so all the `'a'`s together form a palindrome (`"aaa..."`), and so do all the `'b'`s. That means two steps always suffice. One step suffices exactly when the whole string is already a palindrome. An empty string needs zero.

## Steps

1. Empty string: return 0.
2. Check with two pointers whether `s` is a palindrome: return 1 if it is.
3. Otherwise return 2.

## Complexity

- **Time:** O(n) for the palindrome check.
- **Space:** O(1).
