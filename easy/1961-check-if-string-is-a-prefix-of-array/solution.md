# 1961. Check If String Is a Prefix of Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string equals the concatenation of the first few words of a list, using at least one word and only whole words.

## Idea

Walk through the words while keeping a pointer `pos` into `s`. Each word must appear in `s` exactly at `pos`; if it does, move `pos` past it. The answer is true the moment `pos` reaches the end of `s`. A mismatch, or a word that runs past the end, means the answer is false, and so does running out of words before `s` is covered.

## Steps

1. Set `pos = 0`.
2. For each word `w`: if `s` does not contain `w` starting at `pos`, return false.
3. Advance `pos` by `len(w)`; if `pos == len(s)`, return true.
4. After the loop, return false.

## Complexity

- **Time:** O(len(s)), every compared character advances `pos` (we stop as soon as `s` is used up).
- **Space:** O(1).
