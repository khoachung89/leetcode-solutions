# 1960. Maximum Product of the Length of Two Palindromic Substrings

**Difficulty:** Hard · **Tags:** Two Pointers, String, Rolling Hash, Hash Function, Manacher, Palindromic Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two non-overlapping substrings of `s`, both palindromes of odd length. Return the largest possible product of their lengths.

## Idea

Two non-overlapping substrings are separated by some split point: the first lies in `s[0..i]`, the second in `s[i+1..]`. So if we know

- `pre[i]`: the longest odd palindrome lying entirely inside `s[0..i]`, and
- `suf[i]`: the longest odd palindrome lying entirely inside `s[i..n-1]`,

the answer is `max over i of pre[i] * suf[i + 1]`.

Manacher's algorithm gives, in O(n), the radius `rad[c]` of the longest odd palindrome centered at every `c`: it spans `[c - rad[c] + 1, c + rad[c] - 1]` with length `2 * rad[c] - 1`.

Building `pre`:

1. Record each center's longest palindrome at its right end: `pre[c + rad[c] - 1] = max(..., 2 * rad[c] - 1)`.
2. A palindrome of length `L` ending at `i + 1` contains one of length `L - 2` (same center) ending at `i`, so sweep right to left with `pre[i] = max(pre[i], pre[i + 1] - 2)`. Now `pre[i]` is the longest odd palindrome ending exactly at `i`.
3. Take a running maximum from left to right, so `pre[i]` covers palindromes ending anywhere up to `i`.

`suf` is the mirror image (record at the left end, sweep left to right with `- 2`, then a running maximum from the right).

## Steps

1. Run Manacher for odd palindromes to get `rad`.
2. Build `pre` and `suf` as above.
3. Return the maximum of `pre[i] * suf[i + 1]` for `i` from 0 to `n - 2`.

The product can exceed `2^31`, so use 64-bit integers in C#.

## Complexity

- **Time:** O(n), Manacher is linear and the rest is a few sweeps.
- **Space:** O(n).
