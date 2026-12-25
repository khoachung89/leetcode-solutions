# 4098. Minimize the Maximum Value of GCD-Connected Array

**Difficulty:** Medium · **Tags:** Math, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Build a strictly increasing array of positive integers of length `n` in which neighbours share a factor greater than 1 and position `index` holds `value`; minimise the last element, or report that no such array exists.

## Idea
Two consecutive integers are coprime, so every step is at least 2. An even number can step by exactly 2 forever. An odd number `v` can only reach a neighbour that shares a prime factor `q` of `v`, so the step is a multiple of `q` and at least `p`, the smallest prime factor of `v`; stepping by `p` lands on an even number (odd plus odd), after which steps of 2 work.

After `index`: with `m = n - 1 - index` more elements, the last is `value + 2m` for even `value` and `value + p + 2(m - 1)` for odd `value` (and just `value` when `m = 0`). Before `index`: the elements must stay at least 2 (1 shares no factor with anything), so the longest chain below an even `value` is `value/2 - 1` and below an odd one `(value - p)/2`; if that is shorter than `index`, there is no array. `value = 1` is always impossible because `n >= 2`.

## Steps
1. If `value == 1`, return -1.
2. Find `p`, the smallest prime factor of `value`, by trial division.
3. Compute the longest chain below `value` (`value/2 - 1` if even, `(value - p)/2` if odd) and return -1 if it is less than `index`.
4. With `m = n - 1 - index`, return `value` if `m = 0`, `value + 2m` if `value` is even, else `value + p + 2(m - 1)` (as a 64-bit value).

## Complexity
- **Time:** O(sqrt(value)).
- **Space:** O(1).
