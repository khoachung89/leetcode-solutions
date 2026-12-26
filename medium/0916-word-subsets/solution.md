# 916. Word Subsets

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/word-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A word of the first list is "universal" if, for every word of the second list, it contains each letter at least as many times as that word does. Return all universal words (any order).

## Idea

Checking every pair of words is too slow. All requirements are of the form "at least `k` copies of letter `c`", and several such requirements on the same letter collapse into the largest one. So merge the whole second list into one 26-entry array `need[c] = max count of c over all words2`. A word is universal exactly when its own letter counts cover `need`.

## Steps

1. Build `need` by taking, for each letter, the maximum count over the words of `words2`.
2. For each word of `words1`, count its letters.
3. Keep it if `count[c] >= need[c]` for all 26 letters.

## Complexity

- **Time:** O(A + B), where A and B are the total lengths of the two lists (26 checks per word is a constant).
- **Space:** O(1) besides the output.
