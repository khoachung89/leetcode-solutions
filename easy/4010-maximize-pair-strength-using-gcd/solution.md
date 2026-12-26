# 4010. Maximize Pair Strength Using GCD

**Difficulty:** Easy · **Tags:** Array, Math, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximize-pair-strength-using-gcd/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For two entries `a` and `b` of the array (different positions), their strength is `a · b / gcd(a, b)^2`. Return the largest strength over all pairs.

## Idea

Write `a = g · x` and `b = g · y` with `g = gcd(a, b)`. Then `a · b / g^2 = x · y`: the strength is just the product of the two cofactors left after removing the common part. Computing it as `(a / g) · (b / g)` keeps every intermediate value small (at most `10^10`, so a 64-bit integer is enough) and avoids a huge `a · b` followed by a division.

With at most 2000 numbers there are about two million pairs, so checking every pair with Euclid's algorithm is fast enough.

## Steps

1. For every pair `i < j`, compute `g = gcd(nums[i], nums[j])`.
2. Its strength is `(nums[i] / g) · (nums[j] / g)`.
3. Return the maximum.

## Complexity

- **Time:** O(n^2 · log V), with `V` the largest value.
- **Space:** O(1).
