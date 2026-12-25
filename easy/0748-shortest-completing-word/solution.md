# 748. Shortest Completing Word

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/shortest-completing-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the letters of a licence plate, ignoring digits, spaces and case. Among the given words, return the shortest one that contains all of those letters with their multiplicities; on a tie in length, the one that appears first.

## Idea

"Contains all letters with multiplicity" is a comparison of two letter-count arrays: the word's count must be at least the plate's count for each of the 26 letters. Counting is linear, and skipping words that are not strictly shorter than the current answer gives the earliest shortest word automatically.

## Steps

1. Build `need[26]` from the plate's letters, lowercased.
2. For each word in order: skip it if an answer exists and the word is not shorter.
3. Otherwise count its letters into `have[26]`; if `have[c] >= need[c]` for every letter, it becomes the answer.
4. Return the answer.

## Complexity

- **Time:** O(P + total length of the words), with a 26-step check per word.
- **Space:** O(1), two arrays of 26 counts.
