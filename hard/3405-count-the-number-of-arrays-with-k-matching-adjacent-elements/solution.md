# 3405. Count the Number of Arrays with K Matching Adjacent Elements

**Difficulty:** Hard · **Tags:** Math, Combinatorics, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count arrays of length `n` with values in `1..m` in which exactly `k` neighbouring pairs hold equal values, modulo `10^9 + 7`.

## Idea

Look at the `n - 1` gaps between neighbours. Each gap is either "same" (the value repeats) or "change". Pick which `k` gaps are "same": `C(n - 1, k)` ways. Once the pattern is fixed, the array is built left to right: the first value has `m` choices, a "same" gap has exactly 1 choice, and a "change" gap has `m - 1` choices (anything but the previous value). The choices are independent, so the count is

`C(n - 1, k) · m · (m - 1)^(n - 1 - k)`.

The binomial coefficient is computed from factorials, dividing by multiplying with modular inverses; since the modulus is prime, Fermat's little theorem gives `x^(-1) = x^(p - 2) mod p`.

Edge case: `m = 1` gives `0^(n - 1 - k)`, which is 1 only when `k = n - 1`, matching the single all-ones array.

## Steps

1. Build factorials up to `n - 1` modulo `p`.
2. `C = fact[n-1] · inverse(fact[k] · fact[n-1-k])`.
3. Return `C · m · (m - 1)^(n - 1 - k) mod p` using fast exponentiation.

## Complexity

- **Time:** O(n + log p).
- **Space:** O(n) for the factorials.

JavaScript multiplies modulo `p` by splitting one factor into 16-bit halves so no product exceeds 2^53.
