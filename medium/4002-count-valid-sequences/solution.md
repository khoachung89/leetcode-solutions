# 4002. Count Valid Sequences

**Difficulty:** Medium · **Tags:** Math, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-valid-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ordered sequences of `k` positive integers that add up to `n` and whose product is even, modulo `10^9 + 7`.

## Idea

"Product is even" means "at least one part is even", which is awkward to count directly. Its complement, "every part is odd", is easy. So count all sequences and subtract the all-odd ones.

- All sequences of `k` positive parts with sum `n`: by stars and bars, `C(n - 1, k - 1)`.
- All-odd sequences: write each part as `2a + 1` with `a >= 0`. Then `2 * sum(a) + k = n`, so `n - k` must be even and the `a`s are `k` non-negative numbers summing to `(n - k) / 2`: `C((n - k) / 2 + k - 1, k - 1)` ways. If `n - k` is odd there are none.

## Steps

1. Precompute factorials and inverse factorials up to `n` modulo `p`.
2. `total = C(n - 1, k - 1)`.
3. `odd = C((n - k) / 2 + k - 1, k - 1)` if `n - k` is even, else 0.
4. Return `(total - odd) mod p`, kept non-negative.

## Complexity

- **Time:** O(n) for the factorial tables (plus one modular power).
- **Space:** O(n).
