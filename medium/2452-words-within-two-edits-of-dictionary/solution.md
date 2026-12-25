# 2452. Words Within Two Edits of Dictionary

**Difficulty:** Medium · **Tags:** Array, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/words-within-two-edits-of-dictionary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All words have the same length. An edit replaces one letter. Keep, in their original order, the query words that can be turned into some dictionary word with at most two edits.

## Idea

Since words have equal length and an edit only replaces a letter, the number of edits needed equals the number of positions where the two words differ (Hamming distance). With at most 100 words of at most 100 letters on each side, comparing every query with every dictionary word is cheap; stop a comparison as soon as a third mismatch shows up.

## Steps

1. For each query, scan the dictionary.
2. Count mismatched positions with the dictionary word, giving up once the count passes 2.
3. If some dictionary word is within 2, keep the query (duplicates stay, order is preserved).

## Complexity

- **Time:** O(q * d * n) for q queries, d dictionary words, length n.
- **Space:** O(1) besides the output.
