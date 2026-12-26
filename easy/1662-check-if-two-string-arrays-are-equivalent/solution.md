# 1662. Check If Two String Arrays are Equivalent

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two lists of strings, decide whether gluing each list's strings together in order yields the same string.

## Idea

Joining both lists and comparing works, but it copies everything. Instead keep two cursors, each a (word index, character index) pair, and advance them together one character at a time. A mismatch means the strings differ; if one cursor runs out before the other, the lengths differ.

## Steps

1. Start both cursors at the first character of the first word.
2. While both lists still have characters, compare the two current characters; return false on a mismatch.
3. Advance each cursor; when it passes the end of its word, move to the start of the next word.
4. Return true only if both cursors finished at the same time.

## Complexity

- **Time:** O(total characters).
- **Space:** O(1) extra.
