# 3083. Existence of a Substring in a String and Its Reverse

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some substring of length 2 of `s` also appears as a substring of `s` written backwards.

## Idea

A length-2 piece of the reversed string is just some adjacent pair `ab` of `s` read as `ba`. So the question is: does `s` contain a pair `ab` and also the pair `ba`? A pair of equal letters (`aa`) is its own reverse and answers yes immediately. Store all adjacent pairs in a set (or a 26 x 26 table) and look each one up reversed.

## Steps

1. Record every adjacent pair `s[i] s[i+1]`.
2. Return true if some recorded pair, reversed, is also recorded.

## Complexity

- **Time:** O(n).
- **Space:** O(1): at most 26 · 26 pairs.
