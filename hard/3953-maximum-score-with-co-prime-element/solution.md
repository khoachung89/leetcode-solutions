# 3953. Maximum Score with Co-Prime Element

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Combinatorics, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-with-co-prime-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each element may be replaced by any value from `1` to `maxVal`, at a cost of 1 per replaced element. Then one element must be picked that shares no common factor with any other element. The score is the picked value minus the number of replacements; maximise it.

## Idea
Fix the picked value `v`. Every other element that shares a factor with `v` has to be replaced (replacing it by `1` always works), and nothing else needs to change. So everything depends on `bad(v)`, the number of elements `x` with `gcd(x, v) > 1`.

- **Keep an original element `x` and pick it:** the other bad elements are `bad(x)` minus the element itself (which is bad for itself when `x > 1`). Score `x - (bad(x) - [x > 1])`.
- **Replace some element by `v <= maxVal` and pick it:** if some element is bad for `v`, replace one of those (it had to change anyway), giving cost `bad(v)`; if none is bad we still pay 1 for the replacement. Score `v - max(bad(v), 1)`.

Counting `bad(v)` for every `v` at once is a classic Moebius inversion. Let `cnt[d]` be the number of elements divisible by `d`. Then the number of elements coprime with `v` is the sum of `mu(d) * cnt[d]` over the divisors `d` of `v`, and `bad(v) = n - coprime(v)`. Both `cnt` and the divisor sums are computed with harmonic loops over multiples.

## Steps
1. Let `M = max(maxVal, max(nums))`. Count how often each value occurs.
2. `cnt[d]` = sum of the occurrence counts of the multiples of `d`.
3. Compute `mu` with a linear sieve.
4. For each `d` with `mu[d] != 0`, add `mu[d] * cnt[d]` to `coprime[v]` for every multiple `v` of `d`.
5. Take the best score over both cases above.

## Complexity
- **Time:** O(M log M) for the harmonic loops, plus O(n).
- **Space:** O(M).
