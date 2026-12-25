# 3326. Minimum Division Operations to Make Array Non Decreasing

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation divides an element by its greatest proper divisor. Find the fewest operations that make the array non-decreasing, or -1 if impossible.

## Idea

Dividing `v` by its greatest proper divisor leaves its smallest prime factor, and a second operation changes nothing (a prime or 1 stays put). So each element has only two possible values: itself or its smallest prime factor. Going from right to left, the last element should stay as big as possible, so we only shrink an element when it is bigger than its right neighbour; if even the shrunk value is too big, it is impossible.

## Steps

1. Sieve smallest prime factors up to `max(nums)`.
2. Walk `i` from `n - 2` down to 0. If `nums[i] > nums[i + 1]`, replace it by `spf[nums[i]]` and count one operation.
3. If it is still greater, return -1. Otherwise return the count.

## Complexity

- **Time:** O(M log log M + n) with M = max(nums).
- **Space:** O(M) for the sieve.
