# 3646. Next Special Palindrome Number

**Difficulty:** Hard · **Tags:** Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/next-special-palindrome-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A number is special when it is a palindrome and each digit `d` it uses appears exactly `d` times. Return the smallest special number strictly greater than `n`.

## Idea

Special numbers are rare. Choose a set of digits; its length is the sum of the digits. A palindrome can have at most one digit with an odd count, so at most one odd digit is allowed, and it sits in the middle. Since `n <= 10^15`, a 16-digit special number (digits {2, 6, 8}) is always above `n`, so lengths up to 16 suffice. For each valid digit set, generate every arrangement of the left half (each digit `d` appearing `d/2` times), mirror it, and collect. That gives only about 2,300 numbers; sort them and binary search for the first one above `n`.

## Steps

1. For each non-empty subset of digits 1..9 with digit sum at most 16 and at most one odd digit:
2. Build every distinct ordering of the half multiset (digit `d` taken `d / 2` times) by backtracking.
3. Form `half + middle + reverse(half)` and store it.
4. Sort all numbers once; answer each call with an upper-bound binary search.

## Complexity

- **Time:** Precomputation is a few thousand numbers; each query is O(log C).
- **Space:** O(C), C ≈ 2,300.
