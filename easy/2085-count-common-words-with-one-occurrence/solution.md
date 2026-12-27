# 2085. Count Common Words With One Occurrence

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-common-words-with-one-occurrence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two lists of words, count the words that occur exactly once in the first list and also exactly once in the second.

## Idea

The condition is about counts in each list, so count each list separately with a hash map. A word qualifies when both counts equal `1`. Walking the first map and checking the second covers every candidate once.

## Steps

1. Build `c1` and `c2`, word frequencies of the two lists.
2. For every word `w` in `c1` with count `1`, add one to the answer if `c2[w]` is also `1` (a missing word counts as `0`).
3. Return the answer.

## Complexity

- **Time:** O(L), where `L` is the total length of all words (hashing reads each word).
- **Space:** O(L) for the two maps.
