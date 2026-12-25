# 1002. Find Common Characters

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/find-common-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every letter that occurs in all the given words, repeated as many times as it occurs in every one of them (a multiset intersection). Any order is fine.

## Idea

A letter can appear in the answer only as often as it appears in the word where it is rarest. So count the 26 letters in each word and keep, per letter, the minimum count seen so far.

## Steps

1. Start with `common[letter] = infinity` for all 26 letters.
2. For each word, count its letters and set `common[i] = min(common[i], count[i])`.
3. Output each letter `i` repeated `common[i]` times.

## Complexity

- **Time:** O(total length of the words + 26 · number of words).
- **Space:** O(1): two arrays of 26 counters (plus the output).
