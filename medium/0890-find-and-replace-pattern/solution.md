# 890. Find and Replace Pattern

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/find-and-replace-pattern/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep the words that have the same "shape" as a pattern: there must be a one-to-one renaming of letters that turns the pattern into the word. The words may be returned in any order.

## Idea

A word fits when the letter correspondence position by position is a bijection: the same pattern letter always meets the same word letter, and two different pattern letters never meet the same word letter. Track both directions with two maps; one map alone would accept `"ccc"` for pattern `"abc"`.

## Steps

1. For each word (of the pattern's length), walk the positions with maps `fwd` (word letter to pattern letter) and `back` (pattern letter to word letter).
2. At each position, record the pair if new; if either map already holds a different partner, the word fails.
3. Collect the words that pass.

## Complexity

- **Time:** O(total length of the words).
- **Space:** O(1) per word (at most 26 entries per map), plus the output.
