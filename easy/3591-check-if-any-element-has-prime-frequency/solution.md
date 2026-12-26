# 3591. Check if Any Element Has Prime Frequency

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Counting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/check-if-any-element-has-prime-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return true if some value occurs in the array a prime number of times.

## Idea

Count occurrences with a hash map, then test each count for primality by trial division up to its square root. Counts are at most `n`, so this is cheap.

## Steps

1. Count every value.
2. For each count, check whether it is prime (`< 2` is not; otherwise no divisor up to `sqrt`).
3. Return true on the first prime count, false at the end.

## Complexity

- **Time:** O(n + d * sqrt(n)) for `d` distinct values, at most O(n sqrt n) and usually far less.
- **Space:** O(d).
