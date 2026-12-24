# 3463. Check If Digits Are Equal in String After Operations II

**Difficulty:** Hard · **Tags:** Math, String, Combinatorics, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same process as problem 3461 (replace the digits by pairwise sums mod 10 until two remain, then compare them), but the string can be up to 10^5 long, so simulation is too slow.

## Idea

The process is Pascal's triangle: after reducing a string of length `n` to two digits, the first digit is `sum C(n-2, i) · s[i]` and the second is `sum C(n-2, i) · s[i+1]`, all mod 10. So we only need binomial coefficients modulo 10.

10 is not prime, but `10 = 2 · 5`. Compute `C(m, i)` mod 2 and mod 5 separately with **Lucas' theorem** (multiply the small binomials of the base-p digits; mod 2 this reduces to "`i`'s bits are a subset of `m`'s bits"), then glue them with the Chinese remainder theorem: `x = (5 · r2 + 6 · r5) mod 10`, because 5 is 1 mod 2 and 0 mod 5, and 6 is 0 mod 2 and 1 mod 5.

## Steps

1. `m = n - 2`.
2. For each `i` in `0..m`: `c = C(m, i) mod 10` via Lucas mod 2 and mod 5 plus CRT.
3. Accumulate `c · s[i]` and `c · s[i+1]` modulo 10.
4. Return whether the two sums are equal.

## Complexity

- **Time:** O(n log n) (each Lucas step walks the base-5 digits).
- **Space:** O(1).
