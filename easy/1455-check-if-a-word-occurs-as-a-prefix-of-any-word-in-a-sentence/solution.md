# 1455. Check If a Word Occurs As a Prefix of Any Word in a Sentence

**Difficulty:** Easy · **Tags:** Two Pointers, String, String Matching · [Problem on LeetCode](https://leetcode.com/problems/check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence is made of words separated by single spaces. Return the 1-based position of the first word that starts with a given search word, or `-1` if no word does.

## Idea

Only the start of each word matters, so split the sentence on spaces and test each word in order with a prefix check. The first match is the answer, which also handles several matches (we want the earliest).

## Steps

1. Split the sentence on single spaces.
2. Walk the words with a 1-based counter.
3. Return the counter at the first word that starts with `searchWord`.
4. If none does, return `-1`.

## Complexity

- **Time:** O(L), where `L` is the sentence length: each prefix check stops after at most `len(searchWord)` characters and the split reads the sentence once.
- **Space:** O(L) for the list of words (a manual scan with two pointers would make it O(1)).
