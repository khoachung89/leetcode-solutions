# 1830. Minimum Number of Operations to Make String Sorted

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Combinatorics, Counting, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A fixed operation is applied to a string over and over until it is sorted; report how many times it runs, modulo `10^9 + 7`.

## Idea

The operation is exactly the classic "previous permutation" step: find the rightmost descent, swap with the largest smaller letter to its right, and reverse the tail. Each application moves the string to the permutation just before it in lexicographic order (among distinct arrangements of the same letters), and the sorted string is the very first one. So the answer is the **rank** of `s`: how many distinct arrangements of its letters are lexicographically smaller.

Count that rank position by position. Fixing the prefix `s[0..i-1]`, every arrangement that puts at position `i` a letter smaller than `s[i]` (taken from the suffix `s[i..]`) and anything after it is smaller. With suffix length `L`, letter counts `cnt`, and `smaller` = number of suffix letters below `s[i]`, that count is `smaller * (L-1)! / prod(cnt[c]!)`. Factorials and their modular inverses (via Fermat's little theorem, `a^(p-2)`) are precomputed.

## Steps

1. Precompute `fact[0..n]` and `invFact[0..n]` modulo `p`.
2. Walk `s` from right to left, adding `s[i]` to `cnt`.
3. Let `smaller` be the sum of `cnt` over letters below `s[i]`. Add `smaller * fact[L-1] * prod(invFact[cnt[c]])` to the answer.
4. Return the answer modulo `p`.

## Complexity

- **Time:** O(26 * n).
- **Space:** O(n) for the factorial tables.
