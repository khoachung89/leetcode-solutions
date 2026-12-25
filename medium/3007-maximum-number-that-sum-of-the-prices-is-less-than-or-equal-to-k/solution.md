# 3007. Maximum Number That Sum of the Prices Is Less Than or Equal to K

**Difficulty:** Medium · **Tags:** Math, Binary Search, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The price of a number is how many of its set bits sit at 1-based positions divisible by `x`. Find the largest `num` whose prices for `1..num` add up to at most `k`.

## Idea

The running total of prices only grows with `num`, so we can **binary search** on `num` if we can compute the total for a given `n` quickly.

Count bit position by bit position instead of number by number. For 0-based bit `b`, the pattern over `0, 1, 2, ...` is `2^b` zeros then `2^b` ones, repeating with period `2^(b+1)`. Among `0..n` the number of ones at bit `b` is

`(n + 1) // 2^(b+1) · 2^b + max(0, (n + 1) % 2^(b+1) - 2^b)`.

Only the bits `b = x-1, 2x-1, ...` count. Summing over them gives the total in O(log n / x). We stop early once the total passes `k`.

Upper bound: every number from `2^(x-1)` on has its bit at position `x` set half of the time, so the total for `n` is roughly at least `n/2 - 2^x`. The answer is therefore below `2k + 2^x`, which stays under 2^53, so JavaScript numbers remain exact.

## Steps

1. `fits(n)`: sum the counts of ones at bits `x-1, 2x-1, ...` among `0..n`; return false as soon as the sum exceeds `k`.
2. Binary search the largest `n` in `[0, 2k + 2^x]` with `fits(n)`.

## Complexity

- **Time:** O(log(k) · log(k) / x).
- **Space:** O(1).
