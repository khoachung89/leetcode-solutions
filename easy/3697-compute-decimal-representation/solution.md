# 3697. Compute Decimal Representation

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/compute-decimal-representation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write the positive integer `n` as a sum of as few terms as possible, where each term is a single non-zero digit times a power of ten, and return the terms from largest to smallest.

## Idea

Each non-zero decimal digit `d` at place `10^p` contributes exactly `d * 10^p`, and these terms add up to `n`. Fewer terms are impossible: a term of the form `d * 10^p` only touches one decimal place, and a sum of such terms with at most one term per place has no carries, so every non-zero digit needs its own term. Zero digits contribute nothing and are skipped.

## Steps

1. Peel digits from the right with `n % 10` and `n / 10`, tracking the place value `1, 10, 100, ...`.
2. For every non-zero digit store `digit * place`.
3. Reverse the list so the largest term comes first.

## Complexity

- **Time:** O(log n).
- **Space:** O(log n) for the output.
