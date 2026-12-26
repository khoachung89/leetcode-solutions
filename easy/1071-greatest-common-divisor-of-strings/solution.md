# 1071. Greatest Common Divisor of Strings

**Difficulty:** Easy · **Tags:** Math, String, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/greatest-common-divisor-of-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string `x` "divides" `s` when `s` is `x` written one or more times in a row. Return the longest string that divides both inputs, or an empty string if there is none.

## Idea

Two facts make this short:

1. **A common divisor exists if and only if `str1 + str2 == str2 + str1`.** If both are made of copies of a block `x`, both concatenations are the same number of copies of `x`. Conversely, if the two orders agree, the strings commute, and commuting strings are always powers of one common block.
2. **Then the longest divisor has length `gcd(len(str1), len(str2))`.** Once both strings are copies of a base block, any block whose length divides both lengths and is a multiple of the base length works; the largest such length is the gcd.

So check the concatenations, compute the gcd of the lengths with Euclid's algorithm, and return that prefix.

## Steps

1. If `str1 + str2 != str2 + str1`, return `""`.
2. Compute `g = gcd(len(str1), len(str2))`.
3. Return the first `g` characters of `str1`.

## Complexity

- **Time:** O(n + m) for the concatenation compare (the gcd takes O(log) steps).
- **Space:** O(n + m) for the two concatenations.
