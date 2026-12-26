# 1678. Goal Parser Interpretation

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/goal-parser-interpretation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A command string is built only from the pieces `"G"`, `"()"` and `"(al)"`. Translate them to `"G"`, `"o"` and `"al"` respectively and return the joined result.

## Idea

The three pieces can be told apart by at most two characters: a `G` is itself; after an opening parenthesis, the next character is either `)` (the piece `"()"`) or `a` (the piece `"(al)"`). So one scan with an index that jumps over each whole piece is enough, without any search-and-replace.

## Steps

1. Start at `i = 0` with an empty output buffer.
2. If `command[i]` is `G`, write `G` and move 1.
3. Otherwise, if `command[i + 1]` is `)`, write `o` and move 2.
4. Otherwise write `al` and move 4.
5. Repeat until the end and return the buffer.

## Complexity

- **Time:** O(n), each character is looked at a constant number of times.
- **Space:** O(n) for the output.
