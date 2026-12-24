# 906. Super Palindromes

**Difficulty:** Hard · **Tags:** Math, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/super-palindromes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A positive integer is "super" when it is a palindrome and also the square of a palindrome. Given a range `[left, right]` as decimal strings (values below 10^18), count the super palindromes inside it.

## Idea

Do not scan the range or even all square roots up to 10^9. Every super palindrome is `r * r` for a palindromic root `r <= 10^9`, and a palindrome is fixed by its first half. So enumerate halves `k = 1 .. 99999`, mirror each into an odd-length root (`123 -> 12321`) and an even-length root (`123 -> 123321`), square it and check that the square is a palindrome inside the range. For a fixed parity the roots increase with `k`, so we can stop as soon as the square passes `right`. That is at most about 2 * 10^5 candidates.

The square can reach 10^18, beyond JavaScript's safe integers, so JS/TS use `BigInt`; C# uses `ulong` and stops once a root passes 10^9 (its square would exceed any allowed `right`).

## Steps

1. Parse `left` and `right` as 64-bit or big integers.
2. For each parity (odd, even) and each half `k` from 1 upward: build the root `r`, compute `sq = r * r`.
3. If `sq > right`, stop this parity. If `sq >= left` and `sq` reads the same backwards, count it.
4. Return the count.

## Complexity

- **Time:** O(W * D), where W is about 10^5 halves per parity (the fourth root of the range limit) and D <= 18 digits per palindrome check.
- **Space:** O(D) for the strings.
