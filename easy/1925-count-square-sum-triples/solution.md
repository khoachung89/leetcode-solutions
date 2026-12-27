# 1925. Count Square Sum Triples

**Difficulty:** Easy · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-square-sum-triples/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the ordered triples `(a, b, c)` of integers between 1 and `n` with `a² + b² = c²`.

## Idea
Once `a` and `b` are fixed, `c` is forced: it must be the square root of `a² + b²`. So there is no need for a third loop; enumerate the pairs and check whether the sum is a perfect square whose root is at most `n`.

## Steps
1. Loop `a` and `b` over `1 .. n`.
2. Let `s = a² + b²` and `c = round(sqrt(s))` (an exact integer square root in Python).
3. If `c <= n` and `c² == s`, count the pair. `(a, b)` and `(b, a)` are different ordered triples, so both are counted.

## Complexity
- **Time:** O(n²).
- **Space:** O(1).
