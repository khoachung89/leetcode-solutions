# 472. Concatenated Words

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming, Depth-First Search, Trie, Sorting · [Problem on LeetCode](https://leetcode.com/problems/concatenated-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of distinct words, return (in any order) every word that can be written as two or more other words of the list joined together; a piece may be used more than once.

## Idea

For a single word this is the classic word-break question: can the word be cut into pieces that are all in a dictionary? The extra condition "at least two other words" is handled by choosing the dictionary carefully. A piece of a concatenated word is always strictly shorter than the word itself, so if we process the words from shortest to longest and test each one only against the words seen before it, every successful split automatically uses at least two pieces, and the word never matches itself.

The word-break test is a prefix DP: `ok[i]` is true when the first `i` characters split into known words, and `ok[i]` holds if some earlier cut `j` has `ok[j]` true and `word[j..i)` is a known word.

## Steps

1. Sort the words by length.
2. Keep a set `known`, initially empty. For each word in order:
   - Run the prefix DP with `ok[0] = true`; for each `i`, look for `j < i` with `ok[j]` and `word[j..i)` in `known`.
   - If `ok[len]` is true, add the word to the answer.
   - Add the word to `known`.
3. Return the answer.

## Complexity

- **Time:** O(n log n + Σ L²·L) in the worst case, where L is a word's length (up to L² substring lookups, each hashing up to L characters). With words of at most 30 characters this is small.
- **Space:** O(Σ L) for the set, plus O(L) for the DP array.
