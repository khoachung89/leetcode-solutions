# 2384. Largest Palindromic Number

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/largest-palindromic-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using some of the digits of a numeric string (each copy at most once, at least one digit), build the largest palindrome with no leading zeros and return it as a string.

## Idea

Only digit counts matter. A palindrome is a left half, an optional middle digit and the mirrored half. A longer number is always larger, so use as many pairs as possible, and to make it as large as possible put bigger digits first: list the pairs from 9 down to 0. The one trap is zeros: if the only pairs are zero pairs, the half would start with `0`, so drop the half entirely. The middle is the biggest digit that still has an unpaired copy. If nothing is left at all (for example `"00"`), the answer is `"0"`.

## Steps

1. Count each digit.
2. Build `half` by appending `d` repeated `count[d] / 2` times for `d` from 9 down to 0.
3. If `half` starts with `0`, set it to empty.
4. Let `mid` be the largest digit with an odd count, or empty.
5. Return `half + mid + reverse(half)`, or `"0"` if that is empty.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output.
