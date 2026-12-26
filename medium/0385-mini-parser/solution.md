# 385. Mini Parser

**Difficulty:** Medium · **Tags:** String, Stack, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/mini-parser/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds either one integer or a bracketed, comma-separated list whose items are integers or further such lists (no spaces, always well formed). Turn it into LeetCode's `NestedInteger` structure.

## Idea

The input is a tiny grammar: a value is a number or `[` values separated by `,` `]`. Brackets nest, and the most recently opened list is always the one that closes first: that last-in, first-out behaviour is what a **stack** models.

Scan the string once, keeping a stack of the lists that are currently open:

- `[` opens a new, empty `NestedInteger` and pushes it.
- A digit or `-` starts a number: read the whole run of digits, wrap it in a `NestedInteger` and add it to the list on top of the stack.
- `]` closes the top list: pop it and add it to the new top (its parent). If the stack is now empty, this was the outermost list, the answer.
- `,` separates items and needs no action, because numbers end where their digits end.

A bare integer (the string does not start with `[`) is handled up front. Recursive descent (a `parse()` that calls itself at every `[`) works just as well and mirrors the grammar; the explicit stack avoids deep recursion on inputs like `[[[[...]]]]`.

`NestedInteger` with `add` and `setInteger` comes from `tools/` in every language; the harness reads the returned structure back as plain nested JSON (`[123, [456, [789]]]`).

## Steps

1. If `s[0]` is not `[`, return `NestedInteger(int(s))`.
2. For each position `i`:
   - `[`: push `NestedInteger()`;
   - `-` or digit: find the end `j` of the number, add `NestedInteger(int(s[i:j]))` to the top list, continue from `j`;
   - `]`: pop `done`; if the stack is not empty add `done` to the top, else `result = done`.
3. Return `result`.

## Complexity

- **Time:** O(n), each character is read once.
- **Space:** O(d) for the stack, d being the nesting depth (plus the output itself).
