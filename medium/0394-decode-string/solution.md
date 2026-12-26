# 394. Decode String

**Difficulty:** Medium · **Tags:** String, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/decode-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Expand a string in which `k[text]` means `text` repeated `k` times. Brackets can nest, and counts can have several digits.

## Idea

Nested brackets call for a stack. When a `[` opens, we pause the text built so far together with the count that precedes the bracket, and start a fresh buffer. When the matching `]` closes, the fresh buffer is complete: repeat it `k` times and glue it onto the paused text, which becomes the current buffer again.

## Steps

1. Keep `cur` (current text), `num` (count being read) and a stack of `(prefix, count)`.
2. Digit: `num = num * 10 + digit`.
3. `[`: push `(cur, num)`, reset both.
4. `]`: pop `(prefix, k)` and set `cur = prefix + cur * k`.
5. Letter: append to `cur`.
6. Return `cur`.

## Complexity

- **Time:** O(L · d) in the worst case, where L is the output length and d the nesting depth: each `]` copies the text it expands once more.
- **Space:** O(L) for the buffers and the stack.
