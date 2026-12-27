# 1768. Merge Strings Alternately

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/merge-strings-alternately/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a new string by taking characters from two words in turn, starting with the first word; whatever is left of the longer word goes at the end.

## Idea

Use one index `i` for both words. At each step append `word1[i]` if it exists, then `word2[i]` if it exists. Once the shorter word runs out, only the longer one keeps contributing, which is exactly the tail.

## Steps

1. Loop `i` from 0 to `max(len(word1), len(word2)) - 1`.
2. Append `word1[i]` when `i < len(word1)`, then `word2[i]` when `i < len(word2)`.
3. Join the collected characters (use a builder, not repeated string concatenation).

## Complexity

- **Time:** O(n + m).
- **Space:** O(n + m) for the result.
