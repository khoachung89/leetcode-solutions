# 1819. Number of Different Subsequences GCDs

**Difficulty:** Hard · **Tags:** Array, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/number-of-different-subsequences-gcds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Consider every non-empty subsequence of an array of positive integers and its greatest common divisor. Count how many different GCD values appear.

## Idea
There are far too many subsequences, but the possible answers are only the integers `1..max(nums)`. Flip the question: for a candidate `g`, can some subsequence have GCD exactly `g`? Such a subsequence uses only multiples of `g`. Taking more multiples of `g` can only lower the GCD toward `g`, never below it, so `g` is achievable exactly when the GCD of **all** present multiples of `g` equals `g`. Visiting the multiples of every `g` costs `max/1 + max/2 + ...`, a harmonic sum of about `max * ln(max)`.

## Steps
1. Mark which values are present.
2. For each `g` from 1 to `max`: walk `g, 2g, 3g, ...`, folding the GCD of the present ones.
3. As soon as the running GCD equals `g`, count `g` and stop that walk early.
4. Return the count.

## Complexity
- **Time:** O(M log M · log M), where M is the largest value: the harmonic sum of multiples, each with a GCD step.
- **Space:** O(M) for the presence array.
