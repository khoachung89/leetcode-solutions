# 3855. Sum of K-Digit Numbers in a Range

**Difficulty:** Hard · **Tags:** Math, Divide and Conquer, Combinatorics, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Form every string of exactly `k` digits where each digit is taken from the range `l..r` (leading zeros allowed), read each as a number, and return the total of all of them modulo 10^9 + 7. `k` can be as large as 10^9.

## Idea

There are `m^k` numbers (`m = r - l + 1`), far too many to list, so count contributions instead. Fix one position. If that position holds digit `d`, the other `k - 1` positions are free, so `d` appears there in exactly `m^(k-1)` numbers. The position therefore contributes `S · m^(k-1)` times its place value, where `S = l + (l+1) + ... + r`.

Summing the place values `1 + 10 + ... + 10^(k-1)` gives the repunit `(10^k - 1) / 9`. So

`answer = S · m^(k-1) · (10^k - 1) / 9  (mod 10^9 + 7)`.

The division by 9 becomes multiplication by the modular inverse `9^(p-2)` (Fermat, since the modulus `p` is prime), and the powers come from fast exponentiation in O(log k).

## Steps

1. `m = r - l + 1`, `S = (l + r) · m / 2`.
2. `rep = (10^k - 1) · inverse(9)` modulo `p`.
3. Return `S · m^(k-1) · rep` modulo `p`.

JavaScript and TypeScript use `BigInt` because products of two residues exceed 2^53.

## Complexity

- **Time:** O(log k) for the modular powers.
- **Space:** O(1).
