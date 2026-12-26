# 1249. Minimum Remove to Make Valid Parentheses

**Difficulty:** Medium · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string mixes lowercase letters with `(` and `)`. Delete as few brackets as possible so the brackets that remain are balanced, and return any such result.

## Idea

Scan left to right with a stack of the indexes of `(` that are still open. A `)` either closes the most recent open `(` (pop) or has nothing to close, so it must go. After the scan, every index still on the stack is a `(` that was never closed, so it must go too. Each removed bracket is forced, so the number removed is the minimum.

## Steps

1. Walk the string; push the index of every `(`.
2. On `)`: pop if the stack is non-empty, otherwise mark this `)` for removal.
3. Mark every index left on the stack for removal.
4. Build the answer from the characters that are not marked.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stack and the output.
