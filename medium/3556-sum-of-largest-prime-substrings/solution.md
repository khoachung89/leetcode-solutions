# 3556. Sum of Largest Prime Substrings

**Difficulty:** Medium · **Tags:** Hash Table, Math, String, Sorting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-of-largest-prime-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Read every substring of a digit string as a number (leading zeros dropped), keep the distinct primes among them, and return the sum of the three largest (or of all of them if there are fewer than three).

## Idea

The string has at most 10 characters, so there are at most 55 substrings. Each value is below 10^10, so trial division up to its square root (at most 10^5 steps) is cheap. Collect the primes in a set to remove duplicates, sort, and add the top three.

## Steps

1. For every start `i`, extend the end `j` and build the value incrementally (`value * 10 + digit`).
2. Test each new value for primality by trial division and add it to a set.
3. Sort the set in decreasing order and sum the first three.

## Complexity

- **Time:** O(L² · √V) with `L ≤ 10` and `V < 10^10`.
- **Space:** O(L²) for the set.

Values exceed 32 bits, so C# returns `long`.
