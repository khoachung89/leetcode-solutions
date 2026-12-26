# 1309. Decrypt String from Alphabet to Integer Mapping

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of digits and `#` encodes lowercase letters: a single digit `1`-`9` stands for `a`-`i`, and two digits followed by `#` (`10#` to `26#`) stand for `j`-`z`. Decode it.

## Idea

The only ambiguity is whether a digit starts a one-digit or a two-digit code, and the `#` settles it: a two-digit code always has its `#` exactly two positions after its first digit. So while scanning left to right, peek at `s[i + 2]`; if it is `#`, consume three characters, otherwise one. The input is guaranteed to be valid, so no other check is needed.

## Steps

1. Start at `i = 0`.
2. If `s[i + 2]` exists and is `#`, the code is the two digits `s[i..i+1]`; move `i` by 3.
3. Otherwise the code is the single digit `s[i]`; move `i` by 1.
4. Append the letter `'a' + code - 1` and repeat until the end.

## Complexity

- **Time:** O(n): one pass.
- **Space:** O(n) for the output.
