# 722. Remove Comments

**Difficulty:** Medium · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/remove-comments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A C++ program is given as a list of lines. Strip its `//` line comments and `/* ... */` block comments (which may span lines) and return the remaining non-empty lines.

## Idea

Scan the characters once while remembering one bit of state: are we inside a block comment? Outside one, `/*` opens a block, `//` drops the rest of the line, and any other character is kept. Inside one, only `*/` matters. The subtle part is that a block comment can join two lines: the text before it and the text after it form one output line, so the buffer is only flushed at the end of a source line when we are not inside a block.

## Steps

1. Keep `in_block = False` and a character buffer for the current output line.
2. For each source line, walk its characters:
   - inside a block: on `*/` leave the block and skip both characters, otherwise skip one;
   - outside: `/*` enters a block (skip two), `//` ends the line, anything else goes into the buffer.
3. At the end of a line, if not inside a block and the buffer is non-empty, emit it and clear it.

## Complexity

- **Time:** O(total characters)
- **Space:** O(total characters) for the output
