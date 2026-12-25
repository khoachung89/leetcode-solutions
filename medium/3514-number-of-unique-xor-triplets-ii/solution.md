# 3514. Number of Unique XOR Triplets II

**Difficulty:** Medium · **Tags:** Array, Math, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-unique-xor-triplets-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For an array of values up to 1500, count the distinct results of `a ^ b ^ c` over positions `i <= j <= k` (positions may repeat).

## Idea

Values up to 1500 mean every XOR lies below 2048, so there are at most 2048 possible results. Order of positions does not matter for XOR, and repeated positions are allowed, so only the set of distinct values counts. Split the triple: first collect every value of `a ^ b` over pairs of distinct values (including `a` with itself, giving 0), then XOR each reachable pair value with each distinct value. That is two quadratic-but-small loops instead of a cubic one.

## Steps

1. Take the distinct values.
2. Mark every `a ^ b` for pairs of them (`a` may equal `b`).
3. For every marked pair value and every value `c`, mark `p ^ c`.
4. Count the marks.

## Complexity

- **Time:** O(m^2 + 2048 * m) with `m <= 1500` distinct values.
- **Space:** O(2048).
