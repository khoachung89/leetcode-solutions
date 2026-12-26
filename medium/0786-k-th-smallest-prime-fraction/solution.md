# 786. K-th Smallest Prime Fraction

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/k-th-smallest-prime-fraction/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted array holds 1 and distinct primes. Every pair `i < j` gives the fraction `arr[i] / arr[j]`. Return the numerator and denominator of the k-th smallest of these fractions.

## Idea

Listing all n² fractions is too slow, but answering "how many fractions are at most `x`?" is cheap: for a fixed numerator the qualifying denominators form a suffix of the array, and that suffix only moves right as the numerator grows, so one two-pointer sweep counts them in O(n). Binary search `x` in `(0, 1)` until exactly `k` fractions are `<= x`; the largest fraction seen during that sweep is the answer. All fractions are distinct (the denominators are distinct primes), so such an `x` exists.

## Steps

1. Set `lo = 0`, `hi = 1`.
2. Take `mid = (lo + hi) / 2`. Sweep `i` over numerators with a pointer `j` that moves right while `arr[i] / arr[j] > mid`; every index from `j` to the end gives a fraction `<= mid`, so add `n - j`. Track the largest such fraction `arr[i] / arr[j]` by comparing cross products.
3. If the count equals `k`, return that largest fraction. If it is below `k`, move `lo` up to `mid`, otherwise move `hi` down to `mid`.

## Complexity

- **Time:** O(n log W): each count is O(n), and the search halves the interval until it separates two neighbouring fractions (their gap is at least 1 / max²), so about 2·log₂(max) rounds.
- **Space:** O(1).
