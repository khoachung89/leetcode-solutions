# 1209. Remove All Adjacent Duplicates in String II

**Difficulty:** Medium · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly delete any block of `k` equal adjacent characters (the pieces on both sides then join up) until none is left, and return what remains.

## Idea

Re-scanning the string after every deletion costs O(n²/k). A stack processes it in one pass: the stack holds runs `[character, length]`. A new character either extends the top run or starts a new run. When a run reaches length `k` it is popped, which exposes the run before it, so a following character can merge with that older run, exactly the "join up" effect of the deletions.

## Steps

1. For each character `ch`: if the top run has the same character, increase its length and pop it when it reaches `k`; otherwise push `[ch, 1]`.
2. Rebuild the answer by writing each remaining run's character `length` times, bottom to top.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stack.
