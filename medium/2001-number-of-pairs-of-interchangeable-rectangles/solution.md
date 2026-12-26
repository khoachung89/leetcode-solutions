# 2001. Number of Pairs of Interchangeable Rectangles

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Counting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each rectangle is given by its width and height. Two rectangles are interchangeable when their width-to-height ratios are equal. Count the pairs (i < j) of interchangeable rectangles.

## Idea

Equal ratios means equal fractions `w / h`. Comparing floating-point quotients is risky, but a fraction has one exact canonical form: divide both parts by their gcd. Rectangles with the same reduced pair form a group, and a group of size `c` contributes `c * (c - 1) / 2` pairs. Counting on the fly (each new rectangle pairs with all earlier members of its group) gives the same sum in one pass.

## Steps

1. Keep a hash map from the reduced pair `(w / g, h / g)`, with `g = gcd(w, h)`, to how many rectangles have it so far.
2. For each rectangle, add the current count of its key to the answer, then increment that count.
3. Return the total. It can reach about 5 * 10^9, so use a 64-bit integer (C# `long`).

## Complexity

- **Time:** O(n log M), where M is the largest side (one gcd per rectangle).
- **Space:** O(n) for the map.
