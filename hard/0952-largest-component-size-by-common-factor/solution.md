# 952. Largest Component Size by Common Factor

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Union-Find, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/largest-component-size-by-common-factor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Treat each distinct number as a node and connect two numbers when they share a factor greater than 1. Return the size of the largest connected component.

## Idea

Comparing every pair with gcd is O(n²), too slow for 2·10⁴ numbers. Instead, put the prime factors in the graph as hub nodes: a number is connected to each of its primes. Two numbers sharing a factor share a prime, so they meet at that hub. Union-find over the values `0..max` does this directly: union each number with each of its prime factors, found by trial division up to its square root.

## Steps

1. Create union-find over `0..max(nums)`.
2. For each `x`, divide out primes `p` while `p * p <= n`; union `x` with each `p` that divides it. If a factor greater than 1 remains, it is a prime; union `x` with it too.
3. Count how many input numbers share each root; return the largest count.

Only input numbers are counted, so prime hubs that are not in the input do not inflate a component.

## Complexity

- **Time:** O(n · √M · α(M)), where M is the largest value.
- **Space:** O(M) for the parent array.
