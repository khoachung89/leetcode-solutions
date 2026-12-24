# 1096. Brace Expansion II

**Difficulty:** Hard · **Tags:** Hash Table, String, Backtracking, Stack, Breadth-First Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/brace-expansion-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An expression built from lowercase letters, braces and commas describes a set of words: a comma inside braces means "either side" (union) and writing two parts next to each other means "every word of the first followed by every word of the second" (product). Return the sorted list of distinct words it describes.

## Idea

This is a tiny grammar with two operators, and the comma binds more loosely than juxtaposition, just like `+` and `*` in arithmetic:

- `union  := concat (',' concat)*`
- `concat := part part ...` where a part is a single letter or `'{' union '}'`

A recursive descent parser mirrors the grammar with one function per rule and a shared position. Each function returns a **set** of words, so duplicates disappear automatically. `concat` starts from `{""}` and multiplies in each part; `union` merges the sets of its alternatives. A top-level comma is allowed too, since the top level is parsed as a union.

## Steps

1. `parseUnion`: repeatedly call `parseConcat` and merge its words; continue while the next character is a comma (skip it).
2. `parseConcat`: start with `{""}`. While the next character is not `,`, `}` or the end: if it is `{`, skip it, call `parseUnion`, skip the `}`; otherwise take the letter as a one-word set. Replace the current set by all concatenations `a + b`.
3. Parse the whole expression with `parseUnion` and sort the result.

## Complexity

- **Time:** proportional to the total length of the intermediate words, bounded by the size of the output times the expression length; tiny for the 60-character limit.
- **Space:** the same order, for the sets.
