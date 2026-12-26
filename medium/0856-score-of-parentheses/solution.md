# 856. Score of Parentheses

**Difficulty:** Medium · **Tags:** String, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/score-of-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A balanced string of parentheses is scored by three rules: `()` is worth 1, two balanced strings side by side add their scores, and wrapping a balanced string in one more pair doubles its score. Compute the score.

## Idea

Expand the rules: wrapping doubles everything inside, and concatenation just adds. So the score is a sum over the innermost pairs `()`, the only places that create value, where each one is doubled once for every pair that encloses it. A core `()` sitting at nesting depth `d` (number of pairs around it) contributes `2^d`. Walking the string while tracking the depth, a `)` that directly follows `(` marks such a core, and after closing it the depth is exactly `d`. This avoids the stack of partial scores entirely.

## Steps

1. Keep `depth = 0` and `score = 0`.
2. On `(`, increase `depth`.
3. On `)`, decrease `depth`; if the previous character was `(`, add `2^depth`.
4. Return `score`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
