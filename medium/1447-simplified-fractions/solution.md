# 1447. Simplified Fractions

**Difficulty:** Medium · **Tags:** Math, String, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/simplified-fractions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List, as strings `"a/b"`, every fraction strictly between 0 and 1 whose denominator is at most `n`, each value once and written in lowest terms. Any order is fine.

## Idea

Every value between 0 and 1 with denominator up to `n` has exactly one lowest-terms form `a/b` with `1 <= a < b <= n`, and a pair `a/b` is in lowest terms exactly when `gcd(a, b) == 1`. So enumerate all pairs and keep the coprime ones; this both avoids duplicates (2/4 is dropped, 1/2 kept) and writes each value in its simplest form.

The gcd comes from Euclid's algorithm: replace `(a, b)` by `(b, a mod b)` until the second number is 0.

## Steps

1. For each denominator `b` from 2 to `n` and numerator `a` from 1 to `b - 1`:
2. If `gcd(a, b) == 1`, add `"a/b"` to the result.
3. Return the result.

## Complexity

- **Time:** O(n² log n): about n²/2 pairs, each with a gcd in O(log n).
- **Space:** O(n²) for the output (O(1) extra).
