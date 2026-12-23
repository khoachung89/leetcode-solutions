# 140. Word Break II

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Dynamic Programming, Backtracking, Trie, Memoization · [Problem on LeetCode](https://leetcode.com/problems/word-break-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same setting as Word Break (139), but instead of yes/no we must list every way to cut the string into dictionary words, each written as a space-separated sentence. Any order is accepted.

## Idea

Backtracking: choose the first word (any dictionary word that is a prefix), then solve the rest of the string the same way. The same suffix is reached through many different first choices, so cache the list of sentences for each suffix start index. A suffix that cannot be split caches an empty list, which also prunes dead ends quickly.

The output itself can be exponential in size, so no algorithm beats the size of the answer; memoization just avoids recomputing shared suffixes.

## Steps

1. Put the words in a hash set.
2. `sentencesFrom(start)` returns all splits of `s[start:]`:
   - At the end of the string return `[""]` (one empty sentence).
   - For each `end > start` with `s[start:end]` in the set, prefix that word to every sentence of `sentencesFrom(end)`.
   - Cache the result by `start`.
3. Return `sentencesFrom(0)`.

## Complexity

- **Time:** O(n² + S), where S is the total length of all produced sentences (each suffix is expanded once; the string building is bounded by the output).
- **Space:** O(n + S) for the memo and recursion.
