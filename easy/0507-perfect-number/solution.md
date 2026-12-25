# 507. Perfect Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/perfect-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a positive integer equals the sum of its divisors other than itself (for example 6 = 1 + 2 + 3).

## Idea

Testing every number below `num` is O(n), too slow for values up to 10^8. Divisors come in pairs `d` and `num / d`, and one of each pair is at most `sqrt(num)`. So loop `d` from 2 while `d * d <= num`, and for each divisor add both `d` and its partner (only once when they are equal, for perfect squares).

Start the sum at 1, which divides every number, and never add `num` itself. The number 1 has no proper divisors (their sum is 0), so it is handled up front as not perfect.

(There are only five perfect numbers below 10^8: 6, 28, 496, 8128 and 33550336, so a lookup also works, but the divisor sum shows the method.)

## Steps

1. If `num <= 1`, return false.
2. Set `total = 1`; for `d = 2, 3, ...` while `d * d <= num`: if `d` divides `num`, add `d`, and add `num / d` when it differs from `d`.
3. Return `total == num`.

## Complexity

- **Time:** O(sqrt(num)).
- **Space:** O(1).
