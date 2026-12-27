# 2697. Lexicographically Smallest Palindrome

**Difficulty:** Easy · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a lowercase string into a palindrome by replacing as few characters as possible; among all such palindromes return the alphabetically smallest one.

## Idea

A palindrome pairs position `i` with position `n - 1 - i`. Each mismatched pair needs exactly one replacement, and matched pairs need none, so the minimum is forced pair by pair. For a mismatched pair we choose which side to overwrite: copying the smaller letter onto the other side gives the smaller string, and pairs never affect each other, so choosing the smaller letter everywhere is optimal.

## Steps

1. Put two pointers at the ends of the string.
2. While they have not crossed, set both characters to the smaller of the two.
3. Move the pointers inward and return the result.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the character array (strings are immutable).
