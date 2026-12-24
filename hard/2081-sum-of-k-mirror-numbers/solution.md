# 2081. Sum of k-Mirror Numbers

**Difficulty:** Hard · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-k-mirror-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A k-mirror number is a positive integer that reads the same forwards and backwards both in base 10 and in base `k` (no leading zeros). Return the sum of the `n` smallest such numbers.

## Idea

Testing every integer is hopeless: the 30th 7-mirror number is about 6.4 · 10^10. But a k-mirror number must first be a decimal palindrome, and decimal palindromes are rare and easy to generate: a palindrome is fixed by its left half. Generating them in increasing order (by length, then by left half) and keeping those that are also palindromes in base `k` yields the k-mirror numbers in increasing order, so we stop after the `n`-th.

## Steps

1. For `length = 1, 2, 3, ...`, let `half = ceil(length / 2)`.
2. For every `left` from `10^(half-1)` to `10^half - 1`, build the palindrome by appending the digits of `left` in reverse (dropping the last digit of `left` first when `length` is odd, since the middle digit is not repeated).
3. Convert it to base `k`; if the digit list is a palindrome, add it to the sum.
4. Return the sum as soon as `n` numbers have been found.

## Complexity

- **Time:** O(P · log V) where `P` is the number of decimal palindromes up to the answer's largest term `V` (about `2 · sqrt(V)`, well under a million here, since the largest term in range is about 6.4 · 10^10) and each test takes O(log V).
- **Space:** O(log V) for the digit buffer.
