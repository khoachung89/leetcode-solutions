# 2109. Adding Spaces to a String

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/adding-spaces-to-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string and a strictly increasing list of indices into it, return the string with one space inserted just before the character at each listed index.

## Idea

Inserting into a string one space at a time shifts everything after it, which is quadratic. Instead build the answer once: the indices cut the string into consecutive slices, and the result is those slices joined by single spaces. Walking the indices in order is a two-pointer pass (one pointer in the string, one in `spaces`).

## Steps

1. Start with `prev = 0` and an empty list of parts (or a string builder).
2. For each index `idx` in `spaces`, append `s[prev:idx]` and set `prev = idx`.
3. Append the tail `s[prev:]`.
4. Join the parts with a single space.

An index of 0 produces an empty first slice, which correctly gives a leading space.

## Complexity

- **Time:** O(n + m) for a string of length n and m spaces.
- **Space:** O(n + m) for the result.
