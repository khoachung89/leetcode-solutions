# 4030. Check ASCII Palindromic

**Difficulty:** Easy · **Tags:** Two Pointers, String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/check-ascii-palindromic/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Write each letter of a string as its 8-bit ASCII code and decide whether the concatenated bit string is a palindrome.

## Idea
Reversing the whole bit string reverses the order of the bytes and also the bits inside each byte. So the bit string is a palindrome exactly when, for every `i`, the byte of `s[i]` equals the bit-reversed byte of `s[n-1-i]`; for the middle letter of an odd-length string this means its byte is its own reverse.

Check the pairs with two pointers; no need to build the string of `8n` bits.

## Steps
1. Move `i` from the left and `j` from the right while `i <= j`.
2. If `code(s[i]) != reverse8(code(s[j]))`, return false.
3. Return true.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
