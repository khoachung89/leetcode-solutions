# 1998. GCD Sort of an Array

**Difficulty:** Hard · **Tags:** Array, Math, Union-Find, Sorting, Number Theory, Prime Factorization, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/gcd-sort-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may swap two elements whenever their greatest common divisor is above 1, as often as you like. Decide whether the array can be put in non-decreasing order.

## Idea

Think of a graph whose vertices are the elements, with an edge between two elements that share a prime factor. Swaps along edges let any permutation within a connected component happen (adjacent swaps along a spanning tree generate every arrangement), and no element can ever leave its component. So the array is sortable exactly when, at every index, the element there and the element the sorted array puts there are equal or in the same component.

Building that graph pairwise is O(n^2). Instead, link each number to its prime factors with union-find: two numbers sharing a prime end up in the prime's set. A smallest-prime-factor sieve up to the largest value factors each number in O(log value).

## Steps

1. Build a smallest-prime-factor table up to `max(nums)`.
2. Union-find over the values `0..max`. For each number, union it with every distinct prime factor.
3. Sort a copy of the array.
4. For every index, if `nums[i] != sorted[i]` and they have different roots, return false; otherwise return true.

## Complexity

- **Time:** O(M log log M + n log M + n log n), where M is the largest value: sieve, factoring with union-find, and the sort.
- **Space:** O(M) for the sieve and union-find arrays.
