# 4079. Prime Subset Selection I

**Difficulty:** Medium · **Tags:** Math, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/prime-subset-selection-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Among the primes not above `n`, choose as many distinct ones as possible whose total stays within `s`, and return them in increasing order (any optimal choice is accepted).

## Idea
If some `k` primes fit under `s`, then the `k` smallest primes fit too, because each is no larger than the corresponding chosen one. So the maximum count is reached by taking the smallest primes one by one until the next one would overflow `s`, and those primes are themselves a valid answer.

## Steps
1. Sieve of Eratosthenes up to `n`.
2. Walk the primes in increasing order, adding each to the answer while the running sum stays `≤ s`; stop at the first one that does not fit.
3. Return the collected primes.

## Complexity
- **Time:** O(n log log n).
- **Space:** O(n).
