# 2396. Strictly Palindromic Number

**Difficulty:** Medium · **Tags:** Math, Two Pointers, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/strictly-palindromic-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A number is called strictly palindromic when its representation in every base from 2 up to `n - 2` reads the same forwards and backwards. Decide whether `n` has this property.

## Idea

Look at the largest base we must check, `b = n - 2`. Since `n = 1 * b + 2` and `2 < b` once `n >= 5`, the digits of `n` in base `b` are `1` then `2`, i.e. `"12"`, which is not a palindrome. For `n = 4` the only base is 2, where 4 is `"100"`, also not a palindrome. So the answer is always `false`.

A brute-force check (convert to each base and compare with two pointers) would also pass, but it only ever confirms this fact.

## Steps

1. Return `false`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
