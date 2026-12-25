# 1021. Remove Outermost Parentheses

**Difficulty:** Easy · **Tags:** String, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/remove-outermost-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A valid bracket string splits into blocks that are each balanced and cannot be split further. Strip the outer pair of brackets from every block and return what remains, joined together.

## Idea

A stack of `(` only ever holds one kind of symbol, so its size is all that matters: a depth counter. A bracket belongs to a block's outer pair exactly when it opens from depth 0 or closes back to depth 0. Every other bracket is kept.

## Steps

1. Start with `depth = 0` and an empty output.
2. On `(`: if `depth > 0`, append it; then increase `depth`.
3. On `)`: decrease `depth`; if it is still `> 0`, append it.
4. Return the output.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the output (O(1) besides it).
