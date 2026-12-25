# 3115. Maximum Prime Difference

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory, Primality Test · [Problem on LeetCode](https://leetcode.com/problems/maximum-prime-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of small positive integers with at least one prime, return the largest distance between the indexes of two primes (the same index twice counts, giving 0).

## Idea

The largest distance is always between the first prime and the last prime in the array. Scan from the left until a prime appears and from the right until a prime appears. Values are tiny (at most 100), so a trial-division primality test is instant.

## Steps

1. Write `isPrime(x)`: false below 2, otherwise test divisors `d` with `d * d <= x`.
2. Move `first` right from index 0 until `nums[first]` is prime.
3. Move `last` left from the end until `nums[last]` is prime.
4. Return `last - first`.

## Complexity

- **Time:** O(n · √V), with `V <= 100`, so effectively O(n).
- **Space:** O(1).
