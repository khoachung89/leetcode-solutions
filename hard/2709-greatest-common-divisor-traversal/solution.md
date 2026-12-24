# 2709. Greatest Common Divisor Traversal

**Difficulty:** Hard · **Tags:** Array, Math, Union-Find, Number Theory, Prime Factorization, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/greatest-common-divisor-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two indices are linked when their values have a common divisor greater than 1. Decide whether every pair of indices is connected through a chain of such links.

## Idea
Two values share a divisor above 1 exactly when they share a prime factor. Instead of comparing all pairs (too many), add one node per prime: link each index to the primes that divide its value. Indices are then connected in the original graph exactly when they are connected through these prime nodes. A union-find handles this, and a smallest-prime-factor sieve factors every value in O(log value). The answer is yes when all indices end up in one set. Special cases: one element is always fine, and a 1 among two or more elements can never be linked.

## Steps
1. If `n == 1`, return true; if any value is 1, return false.
2. Sieve smallest prime factors up to `max(nums)`.
3. Union-find over `n + max + 1` nodes; for each index, factor its value and union the index with node `n + p` for every distinct prime `p`.
4. Return whether all indices share the root of index 0.

## Complexity
- **Time:** O(M log log M + n log M · α), where M is the largest value.
- **Space:** O(n + M).
