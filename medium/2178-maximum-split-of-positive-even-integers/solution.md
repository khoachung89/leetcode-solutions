# 2178. Maximum Split of Positive Even Integers

**Difficulty:** Medium · **Tags:** Math, Backtracking, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-split-of-positive-even-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a number as a sum of different positive even integers using as many terms as possible, and return one such list; return an empty list when it cannot be done.

## Idea

An odd number is never a sum of even numbers, so the answer is empty. For an even number, the most terms come from the smallest possible terms: `m` distinct positive even numbers sum to at least `2 + 4 + ... + 2m = m(m + 1)`, so `m` can be at most the largest value with `m(m + 1) <= finalSum`.

The greedy reaches that bound: take 2, 4, 6, ... while the remaining amount is at least the next term. The leftover is then smaller than the next term would have been, and it is even, so adding it to the last (largest) term keeps every term distinct and even and makes the sum exact.

## Steps

1. If `finalSum` is odd, return `[]`.
2. Set `next = 2`; while `finalSum >= next`, append `next`, subtract it, and add 2 to `next`.
3. Add what is left of `finalSum` to the last term and return the list.

## Complexity

- **Time:** O(sqrt(finalSum)): the list has about `sqrt(finalSum)` terms.
- **Space:** O(sqrt(finalSum)) for the result.

## Tests

The split is not unique, so the tests use the `maxEvenSplit` validator: distinct positive even integers, summing to `finalSum`, and as many as the bound `m(m + 1) <= finalSum` allows (or `[]` for an odd number). Extra cases include 1, 2, 4, 6, 8, a large odd number and `10^10`, which needs 64-bit integers in C#.
