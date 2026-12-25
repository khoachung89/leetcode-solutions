# 3926. Count Valid Word Occurrences

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-valid-word-occurrences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Glue a list of text pieces together. Split the result into words: a word is a maximal run of lowercase letters and "joining" hyphens, where a hyphen joins only if it has a letter directly on both sides; everything else separates words. For each query, count how many words equal it.

## Idea
Words can span the borders between pieces, so join them first. Then a single left-to-right scan decides for each character whether it belongs to a word: a letter always does, a hyphen only when both neighbours are letters. Count the finished words in a hash map and answer every query by lookup.

## Steps
1. `s = concat(chunks)`.
2. Scan `s`; a character is "inside" if it is a letter, or a hyphen with letters on both sides.
3. When an inside run ends (or the string ends), add the run to a counter.
4. Return `counter[q]` for each query (0 if absent).

## Complexity
- **Time:** O(L + Q), where `L` is the total text length and `Q` the total query length (hashing the strings).
- **Space:** O(L).
