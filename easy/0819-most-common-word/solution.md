# 819. Most Common Word

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/most-common-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a paragraph of text with mixed case and punctuation, and a list of banned words, return the most frequent word that is not banned, in lower case. The answer is guaranteed to be unique.

## Idea

Two small parts: turn the text into clean words, then count. Words are case-insensitive and any punctuation mark (or space) separates them, so lower-case everything and treat every non-letter as a separator. A hash set makes the banned check O(1) and a hash map counts the rest; the winner is the key with the largest count.

A common trap is splitting on spaces only: `"b,b,b"` would then be one word instead of three.

## Steps

1. Put the banned words in a set.
2. Lower-case the paragraph and split it on runs of non-letters, dropping empty pieces.
3. Count every word that is not banned, keeping track of the most frequent one.
4. Return it.

## Complexity

- **Time:** O(P + B) for a paragraph of length P and B banned characters.
- **Space:** O(P + B) for the words, the counts and the set.
