# 564. Find the Closest Palindrome

**Difficulty:** Hard · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/find-the-closest-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an integer as a decimal string (up to 18 digits), return the palindrome closest to it, excluding the number itself. On a tie, return the smaller palindrome.

## Idea

A palindrome is fixed by its left half. The closest palindrome with the same number of digits comes from the left half of `n` mirrored, or from that half made one larger or one smaller before mirroring: changing the half by more moves the palindrome further away. The only other contenders have a different number of digits, and the nearest of those are `99...9` (one digit fewer) and `100...001` (one digit more). So at most five candidates need to be compared.

Numbers can reach 10^18, beyond the exact range of a JavaScript `Number`, so JS/TS use `BigInt`; C# uses `long` (10^18 + 1 still fits).

## Steps

1. Let `L` be the length and `half` the first `ceil(L/2)` digits as a number.
2. Candidates: `10^(L-1) - 1` and `10^L + 1`.
3. For `h` in `half - 1`, `half`, `half + 1`: mirror `h` (without its last digit when `L` is odd) and keep the result only if it has exactly `L` digits (other lengths are already covered by step 2).
4. Drop `n` itself, then pick the candidate with the smallest absolute difference, the smaller one on a tie.

## Complexity

- **Time:** O(L), a constant number of candidates of length L.
- **Space:** O(L) for the strings.
