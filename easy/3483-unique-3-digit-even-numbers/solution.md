# 3483. Unique 3-Digit Even Numbers

**Difficulty:** Easy · **Tags:** Array, Hash Table, Recursion, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/unique-3-digit-even-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using each given digit at most once, count how many distinct even three-digit numbers (no leading zero) can be formed.

## Idea

There are only 450 even numbers from 100 to 998. Instead of building permutations and removing duplicates, test each candidate: it can be formed exactly when, for every digit, the candidate needs no more copies than the input supplies.

## Steps

1. Count how many times each digit appears in the input.
2. For every even number from 100 to 998, count its digits.
3. Count the number if every needed digit is available often enough.

## Complexity

- **Time:** O(n + 450 · 10), linear in the input.
- **Space:** O(1).
