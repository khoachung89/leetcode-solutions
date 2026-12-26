# 921. Minimum Add to Make Parentheses Valid

**Difficulty:** Medium · **Tags:** String, Stack, Greedy, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of `(` and `)`, return the fewest parentheses that must be inserted (anywhere) to make it a balanced sequence.

## Idea

Scan left to right with a counter of open brackets that still lack a partner (a stack that only stores its size). A `)` closes one of them if any exist; if none exist, that `)` can never be matched by anything to its right, so one `(` must be inserted for it. At the end, every `(` still open needs one inserted `)`. Both kinds of fixes are forced, so the sum is the minimum.

## Steps

1. `open = 0`, `added = 0`.
2. For `(`: `open += 1`. For `)`: if `open > 0` then `open -= 1`, else `added += 1`.
3. Return `added + open`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
