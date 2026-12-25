# 3848. Check Digitorial Permutation

**Difficulty:** Medium · **Tags:** Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/check-digitorial-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether the digits of `n` can be arranged (with no leading zero) into a number that equals the sum of the factorials of its own digits.

## Idea
The sum of digit factorials does not depend on the order of the digits. So every arrangement has the same factorial sum `S`, and an arrangement can equal `S` only if it *is* `S`. The question becomes: is `S` written with exactly the same multiset of digits as `n`? `S` is an ordinary number, so it never starts with zero; comparing the sorted digit strings checks the digit counts and the length together.

## Steps
1. Compute `S` = sum of `d!` over the digits of `n`.
2. Return whether the sorted digits of `S` equal the sorted digits of `n`.

## Complexity
- **Time:** O(d log d) for `d <= 10` digits.
- **Space:** O(d).
