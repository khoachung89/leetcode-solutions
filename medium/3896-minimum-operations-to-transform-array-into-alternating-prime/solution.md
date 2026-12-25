# 3896. Minimum Operations to Transform Array into Alternating Prime

**Difficulty:** Medium · **Tags:** Array, Math, Two Pointers, Binary Search, Sorting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using only +1 steps, make every value at an even index prime and every value at an odd index not prime. Return the fewest steps.

## Idea

Each position is independent, so the answer is a sum of per-position costs.

- **Even index:** the cost is the distance to the smallest prime `>= x`. A sieve up to a little above the maximum value plus a "next prime" table built from right to left gives it in O(1).
- **Odd index:** a non-prime costs 0. For a prime `x`, `x + 1` is even; it is non-prime unless `x + 1 = 2`, which cannot happen. The only special case is `x = 2`: `3` is prime, so we need two steps to reach `4`. Every other prime costs 1.

## Steps

1. Sieve up to `max(nums) + 200` (prime gaps below 10^5 are far smaller than 200).
2. Fill `nextPrime[x]` from the top down.
3. Add `nextPrime[x] - x` at even indices, and 0, 1 or 2 at odd indices as above.

## Complexity

- **Time:** O(V log log V + n), where `V` is the largest value.
- **Space:** O(V) for the sieve.
