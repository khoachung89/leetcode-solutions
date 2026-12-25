# 914. X of a Kind in a Deck of Cards

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a deck of numbered cards can be split into groups that all have the same size `x >= 2`, where every card in a group shows the same number.

## Idea

Cards with one number form whole groups of size `x`, so `x` must divide that number's count. One `x` must therefore divide every count at once, i.e. be a common divisor of all counts. Such an `x >= 2` exists exactly when the greatest common divisor of the counts is at least 2 (any common divisor divides the GCD, and the GCD itself is a common divisor).

## Steps

1. Count how often each number appears.
2. Fold the counts with `gcd`, starting from 0 (`gcd(0, c) = c`).
3. Return whether the result is at least 2.

## Complexity

- **Time:** O(n + m log n): counting is O(n); each of the m distinct counts costs one Euclid step chain of O(log n).
- **Space:** O(m) for the counts.
