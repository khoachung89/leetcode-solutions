# 2514. Count Anagrams

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Combinatorics, Counting, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-anagrams/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of words separated by single spaces is an anagram of another when each word, position by position, is a rearrangement of the corresponding word. Count how many distinct anagrams the given string has, modulo `10^9 + 7`.

## Idea

Words are rearranged independently, so the answer is the product over words of the number of distinct arrangements of each word. For a word of length `L` whose letters occur `c_1, c_2, ...` times, that number is the multinomial coefficient `L! / (c_1! · c_2! · ...)`. Division under a modulus becomes multiplication by a modular inverse; since `10^9 + 7` is prime, Fermat's little theorem gives `a^(p-2)` as the inverse of `a`. Precompute factorials and inverse factorials once up to the string length.

## Steps

1. Build `fact[i] = i! mod p` for `i` up to `n`.
2. Compute `invFact[n] = fact[n]^(p-2)` by fast exponentiation, then `invFact[i-1] = invFact[i] · i`.
3. For each word, multiply the answer by `fact[len]` and by `invFact[c]` for every letter count `c`.

In JavaScript/TypeScript the product of two residues can exceed `2^53`, so multiply in two 16-bit halves.

## Complexity

- **Time:** O(n + 26·w + log p) for `w` words: the tables, one pass over the string, and 26 counts per word.
- **Space:** O(n) for the factorial tables.
