# 3185. Count Pairs That Form a Complete Day II

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of hour amounts, count the index pairs `i < j` whose two values add up to a whole number of days, that is, a multiple of 24. The list can be long, so checking every pair is too slow.

## Idea

Only the remainder modulo 24 matters. A value with remainder `r` completes a day with any earlier value whose remainder is `(24 - r) mod 24` (remainder 0 pairs with 0, 12 with 12). Keep a 24-slot counter of remainders seen so far; for each value add the count of its partner remainder, then record its own remainder. This is the "complement" pattern of Two Sum on remainders.

## Steps

1. `seen` = 24 zeros, `pairs` = 0.
2. For each value `h`: `r = h mod 24`; add `seen[(24 - r) mod 24]` to `pairs`; increment `seen[r]`.
3. Return `pairs` (it can exceed 32 bits, so use a 64-bit type).

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), 24 counters.
