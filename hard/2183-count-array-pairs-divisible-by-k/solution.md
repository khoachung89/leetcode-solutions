# 2183. Count Array Pairs Divisible by K

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/count-array-pairs-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` for which `nums[i] * nums[j]` is a multiple of `k`.

## Idea

Checking every pair is O(n^2), too slow for 10^5 numbers. The key fact: whether `x * y` is divisible by `k` only depends on `gcd(x, k)` and `gcd(y, k)`. Indeed `k | x*y` exactly when `k | gcd(x, k) * gcd(y, k)`: the part of `x` that does not divide `k` cannot help.

Every `gcd(x, k)` is a divisor of `k`, and `k <= 10^5` has at most 128 divisors. So group the numbers by `g = gcd(x, k)` and test every pair of groups:

- two different groups `ga`, `gb` with `ga * gb % k == 0` give `cnt[ga] * cnt[gb]` pairs;
- one group with `g * g % k == 0` gives `cnt[g] * (cnt[g] - 1) / 2` pairs.

## Steps

1. Count `gcd(x, k)` for every `x`.
2. For every pair of distinct groups and every single group, add the pairs as above when the product of the two gcds is a multiple of `k`.
3. Return the total (up to about 5 · 10^9, so C# uses `long`).

## Complexity

- **Time:** O(n log k + d^2), where d (at most 128) is the number of divisors of k.
- **Space:** O(d) for the groups.
