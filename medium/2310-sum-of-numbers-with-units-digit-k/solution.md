# 2310. Sum of Numbers With Units Digit K

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest number of positive integers, each ending in the digit `k` (repeats allowed), that add up to `num`. An empty set counts for `num = 0`. Return -1 if it cannot be done.

## Idea

Every allowed number is `10 * t + k` for some `t >= 0`. With `i` of them the sum is `i * k + 10 * (something >= 0)`, and any such multiple of 10 can be reached (put all the extra tens on one number). So `i` numbers work exactly when `i * k <= num` and `num - i * k` is divisible by 10.

Only the last digit of `i * k` matters for the divisibility, and it repeats with period 10 in `i`, so checking `i = 1..10` is enough: if none of them works, no larger `i` will.

## Steps

1. If `num == 0`, return 0.
2. For `i` from 1 to 10: if `i * k > num`, stop; if `(num - i * k) % 10 == 0`, return `i`.
3. Return -1.

Watch `k = 0`: each number must be a positive multiple of 10, which the same test handles (it needs `num % 10 == 0`, giving 1).

## Complexity

- **Time:** O(1), at most 10 checks.
- **Space:** O(1).
