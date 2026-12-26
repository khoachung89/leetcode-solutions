# 319. Bulb Switcher

**Difficulty:** Medium · **Tags:** Math, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/bulb-switcher/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` bulbs start off. In round `i` (for `i` from 1 to `n`) every `i`-th bulb is toggled. Report how many bulbs are on after the last round.

## Idea

Simulating costs O(n log n) or worse and `n` can reach 10^9. Look at one bulb `k` instead: it is toggled in round `i` exactly when `i` divides `k`, so it ends on when `k` has an odd number of divisors. Divisors come in pairs `(d, k / d)`, and the only way a pair collapses into one divisor is `d = k / d`, that is, `k` is a perfect square. So the bulbs left on are the squares `1, 4, 9, ...` up to `n`, and there are `floor(sqrt(n))` of them.

## Steps

1. Return the integer square root of `n`.
2. In languages that compute `sqrt` in floating point, correct the result by one step up or down so that `r² <= n < (r + 1)²` holds exactly.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
