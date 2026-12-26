# 647. Palindromic Substrings

**Difficulty:** Medium · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/palindromic-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings of a string that read the same forwards and backwards. Substrings at different positions count separately even if their text is equal.

## Idea

Every palindrome has a center: a single character (odd length) or the gap between two characters (even length). From a center, a palindrome of radius r exists only if the one of radius r - 1 does, so we can grow outward one step at a time and count each successful step, stopping at the first mismatch. A string of length n has `2n - 1` centers.

## Steps

1. For each center index `c` in `0..2n-2`, set `lo = c / 2` and `hi = lo + c % 2`.
2. While `lo` and `hi` are inside the string and `s[lo] == s[hi]`, count one palindrome and widen: `lo--`, `hi++`.
3. Return the total.

## Complexity

- **Time:** O(n²) in the worst case (all equal characters); each expansion step finds one palindrome, so it is also O(n + answer).
- **Space:** O(1).
