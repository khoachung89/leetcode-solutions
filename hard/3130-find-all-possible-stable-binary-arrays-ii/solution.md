# 3130. Find All Possible Stable Binary Arrays II

**Difficulty:** Hard · **Tags:** Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count binary arrays with exactly `zero` zeros and `one` ones in which no run of equal values is longer than `limit`, modulo 10^9 + 7. Same as part I, with larger limits.

## Idea

Build the array left to right and remember only how many zeros and ones are used and what the last value is. Appending a 0 to any valid array is valid unless it creates a run of `limit + 1` zeros. Those bad arrays are exactly the arrays that ended in 1 just before the last `limit + 1` zeros, i.e. `end1[i - limit - 1][j]`, so they can be subtracted in O(1). With up to 1000 of each value, the O(zero * one) table (about 10^6 cells) is still fast; the subtraction is what avoids an extra factor of `limit`.

## Steps

1. `end0[i][j]` / `end1[i][j]` count valid arrays with `i` zeros and `j` ones ending in 0 / 1.
2. Base cases: `end0[i][0] = 1` for `1 <= i <= limit`, `end1[0][j] = 1` for `1 <= j <= limit`.
3. `end0[i][j] = end0[i-1][j] + end1[i-1][j] - end1[i-limit-1][j]` (last term only when `i > limit`).
4. `end1[i][j]` is symmetric. Keep every value modulo 10^9 + 7, fixing negative remainders.
5. Return `end0[zero][one] + end1[zero][one]`.

## Complexity

- **Time:** O(zero * one).
- **Space:** O(zero * one).
