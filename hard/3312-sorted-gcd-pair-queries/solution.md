# 3312. Sorted GCD Pair Queries

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Binary Search, Combinatorics, Counting, Number Theory, Prefix Sum, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/sorted-gcd-pair-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Consider the gcd of every pair of entries, sorted ascending. For each query index, return the value at that position of the sorted list (which can hold billions of values).

## Idea

Count pairs by gcd value instead of listing them. For a value `g`, let `c` be how many entries are multiples of `g`; then `c(c-1)/2` pairs have a gcd that is a multiple of `g`. Subtracting the pairs whose gcd is exactly `2g, 3g, ...` (already known if we go from large `g` down) leaves the pairs whose gcd is exactly `g`. Summing over `g` and its multiples costs about `M log M` for the largest value `M`.

A prefix sum over these exact counts gives, for every `g`, how many pairs have gcd at most `g`. The answer to query `q` (0-based) is the smallest `g` whose prefix count exceeds `q`, found by binary search.

## Steps

1. Count how often each value occurs.
2. For `g = max .. 1`: `c` = number of entries divisible by `g`; `exact[g] = c(c-1)/2 - sum(exact[2g], exact[3g], ...)`.
3. Build `prefix[g] = exact[1] + ... + exact[g]`.
4. For each query `q`, binary search the smallest `g` with `prefix[g] > q`.

## Complexity

- **Time:** O(M log M + n + Q log M), with `M` the largest value and `Q` the number of queries (harmonic sum over multiples).
- **Space:** O(M) for the counts and the prefix sums.
