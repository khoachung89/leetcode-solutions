# 3618. Split Array by Prime Indices

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/split-array-by-prime-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put the elements whose **index** is a prime number into one group and all other elements into a second group. Return the absolute difference between the two group sums.

## Idea

The only real work is knowing which indexes `0..n-1` are prime, for up to `10^5` indexes. Testing each index by trial division would work, but a sieve of Eratosthenes marks them all in O(n log log n). Remember that 0 and 1 are not prime.

Instead of two sums, keep one signed sum: add the value at a prime index and subtract it otherwise; the answer is the absolute value. Sums reach about `10^14`, so use 64-bit integers.

## Steps

1. Sieve the indexes `0..n-1`.
2. Add `nums[i]` for prime `i`, subtract it otherwise.
3. Return the absolute value.

## Complexity

- **Time:** O(n log log n).
- **Space:** O(n) for the sieve.
