# 2217. Find Palindrome With Fixed Length

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-palindrome-with-fixed-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `q`, return the `q`-th smallest positive palindrome that has exactly `intLength` digits (no leading zeros), or `-1` if there are fewer than `q` of them.

## Idea

A palindrome is fully determined by its first `ceil(intLength / 2)` digits, and ordering palindromes is the same as ordering those left halves. The left halves are simply the consecutive numbers from `10^(h-1)` to `10^h - 1`, where `h` is the half length. So the `q`-th palindrome has left half `10^(h-1) + q - 1`; append its digits in reverse (skipping the middle digit when the length is odd).

## Steps

1. `h = (intLength + 1) / 2`, `start = 10^(h-1)`, `count = 9 * start`.
2. For each query `q`: if `q > count`, answer `-1`.
3. Otherwise `left = start + q - 1`. Take `mirror = left` (even length) or `left / 10` (odd length) and append its digits from last to first to `left`.

## Complexity

- **Time:** O(Q * L) for `Q` queries of length `L`.
- **Space:** O(1) besides the output.

The longest answer has 15 digits, which fits in a 64-bit integer and is exact in a JavaScript number.
