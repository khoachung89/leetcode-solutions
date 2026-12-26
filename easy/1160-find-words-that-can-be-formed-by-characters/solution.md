# 1160. Find Words That Can Be Formed by Characters

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a pool of letters (each usable once per word) and a list of words, add up the lengths of the words that can be spelled from the pool.

## Idea

A word can be spelled exactly when, for every letter, it needs no more copies than the pool holds. Counting letters in fixed arrays of size 26 makes this a simple per-letter comparison.

## Steps

1. Count the letters of `chars` into `have[26]`.
2. For each word, count its letters into a fresh `need[26]`; stop as soon as some `need[c]` exceeds `have[c]`.
3. If the word never exceeded the pool, add its length to the total.

## Complexity

- **Time:** O(|chars| + total length of the words); each word also allocates a 26-slot array.
- **Space:** O(1), two arrays of 26 counts.
