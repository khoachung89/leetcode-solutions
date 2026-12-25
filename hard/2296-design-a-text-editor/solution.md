# 2296. Design a Text Editor

**Difficulty:** Hard · **Tags:** Linked List, String, Stack, Design, Simulation, Doubly-Linked List · [Problem on LeetCode](https://leetcode.com/problems/design-a-text-editor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a tiny editor with a cursor: insert text at the cursor, delete up to `k` characters to its left (returning how many went), and move the cursor up to `k` places left or right (returning the up to 10 characters just left of the cursor after the move). The cursor never leaves the text.

## Idea

Every operation happens **at the cursor**, so split the text there into two stacks whose tops face the cursor:

- `left` holds the characters before the cursor, the last one on top;
- `right` holds the characters after it, the first one on top.

Then typing pushes onto `left`, backspace pops from `left`, and moving the cursor one step pops a character from one stack and pushes it onto the other. The 10 characters to report are simply the top 10 of `left`. Nothing ever shifts the rest of the text, unlike inserting into the middle of one string.

## Steps

1. `addText(text)`: push every character of `text` onto `left`.
2. `deleteText(k)`: `d = min(k, |left|)`; pop `d` characters from `left`; return `d`.
3. `cursorLeft(k)`: move `min(k, |left|)` characters, one by one, from `left` to `right`; return the last `min(10, |left|)` characters of `left`.
4. `cursorRight(k)`: the mirror image, from `right` to `left`, with the same return value.

## Complexity

- **Time:** O(|text|) for `addText`, O(k) for each other call (plus 10 to build the returned string).
- **Space:** O(total characters typed) for the two stacks.
