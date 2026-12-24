# 20. Valid Parentheses

**Difficulty:** Easy · **Tags:** String, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/valid-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string made only of the six characters `()[]{}`, decide whether the brackets are properly balanced: every opener is closed by the same kind of bracket, and pairs are nested correctly rather than crossing.

## Idea

The bracket that must close next is always the most recently opened one that is still open. "Most recent first" is exactly what a stack gives us: push openers, and when a closer arrives, the top of the stack must be its partner.

## Steps

1. Keep a map from each closer to its opener, and an empty stack.
2. For each character:
   - Opener: push it.
   - Closer: if the stack is empty, or the popped opener is not its partner, the string is invalid.
3. At the end the string is valid only if the stack is empty (no opener was left unclosed).

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) in the worst case, e.g. a string of only openers.
