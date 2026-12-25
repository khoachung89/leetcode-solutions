# 3044. Most Frequent Prime

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Matrix, Counting, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve · [Problem on LeetCode](https://leetcode.com/problems/most-frequent-prime/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From every cell of a small digit grid, walk in each of the 8 directions; the digits read so far form a number after every step. Among the numbers greater than 10 that are prime, return the one produced most often (the larger one on a tie), or `-1` if there is none.

## Idea

The grid is at most 6 x 6, so plain enumeration is cheap: 36 cells x 8 directions x at most 5 steps, and each number has at most 6 digits (below 10^6). Build the number incrementally (`v = v * 10 + digit`) as the walk moves, so every step after the first already yields a number of at least two digits, i.e. above 10. Test primality by trial division up to the square root, caching results because the same number can appear from many walks.

## Steps

1. For each cell and each of the 8 directions, start with `v = digit` and step while inside the grid.
2. After each step update `v`; if `v` is prime, increment its count.
3. Pick the prime with the highest count, breaking ties by the larger value; return `-1` if none was counted.

## Complexity

- **Time:** O(m · n · max(m, n) · 8) walk steps, each with an O(sqrt(V)) primality test (cached), where `V < 10^6`.
- **Space:** O(number of distinct values) for the counts and cache.
