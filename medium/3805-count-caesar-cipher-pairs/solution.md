# 3805. Count Caesar Cipher Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-caesar-cipher-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two words of equal length are "similar" when one can be turned into the other by shifting all of its letters forward around the alphabet by the same amount. Count the index pairs `i < j` of similar words.

## Idea

Shifting either word forward is the same as shifting one of them by some amount in `0..25`, so two words are similar exactly when the cyclic differences between consecutive letters agree. A simple canonical form captures this: shift every word so that its first letter becomes `'a'` (subtract `w[0]` from every letter modulo 26). Similar words get the same key, different ones do not.

So similarity is an equivalence relation, and the answer is the number of pairs inside each class. Counting as we go (each word pairs with all earlier words that have the same key) gives `sum C(cnt, 2)` without a second pass.

## Steps

1. Keep a hash map from key to how many words had it so far.
2. For each word, build its key: `(c - w[0]) mod 26` for every letter.
3. Add the current count of that key to the answer, then increase the count.
4. Return the answer (a 64-bit value: up to about 5·10⁹ pairs).

## Complexity

- **Time:** O(n · m), the total length of all words.
- **Space:** O(n · m) for the keys in the map.
