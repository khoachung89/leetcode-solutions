# 1657. Determine if Two Strings Are Close

**Difficulty:** Medium · **Tags:** Hash Table, String, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/determine-if-two-strings-are-close/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two operations are allowed on a string: swap any two positions, or pick two letters that both occur and exchange every occurrence of one with the other. Decide whether one word can be turned into the other with these moves.

## Idea

Think about what each move preserves. Swapping positions means order never matters, only the count of each letter. Exchanging two letters wholesale swaps their counts, so the counts can be permuted freely among the letters that are present, but a letter can never appear or disappear. Hence two words are close exactly when they use the same set of letters and their lists of counts are equal as multisets.

## Steps

1. If the lengths differ, return false.
2. Count each letter in both words (26 counters each).
3. For every letter, it must be present in both words or in neither.
4. Sort both count arrays and compare them element by element.

## Complexity

- **Time:** O(n + 26 log 26) = O(n).
- **Space:** O(1), two arrays of 26 counters.
