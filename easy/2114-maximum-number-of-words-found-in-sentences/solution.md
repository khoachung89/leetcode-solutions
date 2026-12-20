# 2114. Maximum Number of Words Found in Sentences

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/)

## What is asked

Each sentence is a list of words joined by single spaces, with no space at either end. Report how many words the longest sentence (by word count) has.

## Idea

With exactly one space between neighbouring words and none at the ends, a sentence with `k` spaces has `k + 1` words. So we only count spaces; no splitting or extra strings are needed.

## Steps

1. For each sentence, count its spaces and add 1.
2. Return the largest of these counts.

## Complexity

- **Time:** O(total length of all sentences).
- **Space:** O(1).
