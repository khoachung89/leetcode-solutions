# 1930. Unique Length-3 Palindromic Subsequences

**Difficulty:** Medium · **Tags:** Hash Table, String, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/unique-length-3-palindromic-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the distinct strings of length 3 that read the same both ways and can be picked out of a lowercase string as a subsequence (each distinct string counted once, however many ways it can be picked).

## Idea

A length-3 palindrome is `c x c`: the outer letter `c` and a middle letter `x`, 26 * 26 candidates at most. `c x c` is a subsequence exactly when some `x` lies strictly between two copies of `c`. Taking the first and the last occurrence of `c` gives the widest window, so it is enough to check that window: every distinct letter inside it is a valid middle.

For each of the 26 letters, collect the letters strictly between its first and last occurrence into a 26-bit mask and add the mask's popcount.

## Steps

1. Record the first and last index of every letter.
2. For each letter `c` with `last[c] - first[c] >= 2`, OR the bits of the letters in `s[first[c]+1 .. last[c]-1]` into a mask.
3. Add the number of set bits; return the sum.

## Complexity

- **Time:** O(26 * n) in the worst case.
- **Space:** O(1) besides the input.
