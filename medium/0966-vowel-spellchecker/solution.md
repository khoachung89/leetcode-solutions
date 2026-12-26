# 966. Vowel Spellchecker

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/vowel-spellchecker/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query word, return its correction from a word list using rules of falling priority: an exact match; otherwise the first word in the list that matches ignoring letter case; otherwise the first word that matches ignoring case after letting any vowel stand for any other vowel; otherwise an empty string.

## Idea

Each rule is an equality test after normalising the word in some way, so each becomes a hash lookup:

1. the word itself (a set of the list);
2. its lowercase form (map to the **first** list word with that form);
3. its lowercase form with every vowel replaced by `*` (map to the first list word with that shape).

Building the maps in list order and only inserting a key the first time keeps the "first word wins" rule.

## Steps

1. Build `exact`, `byLower` and `byShape` from the word list, keeping the first word for each key.
2. For each query, try `exact`, then `byLower[lower(q)]`, then `byShape[devowel(lower(q))]`, else `""`.

## Complexity

- **Time:** O(total length of all words and queries).
- **Space:** O(total length of the word list) for the three tables.
