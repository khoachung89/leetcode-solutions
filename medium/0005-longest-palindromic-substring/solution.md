# 5. Longest Palindromic Substring

**Difficulty:** Medium · **Tags:** Two Pointers, String, Dynamic Programming, Manacher · [Problem on LeetCode](https://leetcode.com/problems/longest-palindromic-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the longest contiguous piece of a string that reads the same forwards and backwards. If several have the same maximum length, any one of them is fine.

## Idea

Every palindrome is symmetric around a centre. That centre is either a single character (odd length, like `"aba"`) or the gap between two characters (even length, like `"abba"`). A string of length n has `2n - 1` such centres. From each centre, expand outwards with two pointers while the characters on both sides match; the first mismatch ends the palindrome for that centre. Keep the longest one seen.

## Steps

1. Track the best palindrome as `start` and `length`.
2. For every index `c`:
   - expand from `(c, c)` for odd lengths;
   - expand from `(c, c + 1)` for even lengths.
3. Expanding: while `lo >= 0`, `hi < n` and `s[lo] == s[hi]`, move `lo` left and `hi` right. The palindrome found is `s[lo+1 .. hi-1]`, of length `hi - lo - 1`.
4. Return `s[start : start + length]`.

A dynamic-programming table (`dp[i][j]` = "is `s[i..j]` a palindrome") also works in O(n²) time but needs O(n²) memory. Manacher's algorithm reaches O(n) but is much harder to write; centre expansion is the usual interview answer.

## Complexity

- **Time:** O(n²) in the worst case (e.g. all characters equal).
- **Space:** O(1) besides the returned string.
