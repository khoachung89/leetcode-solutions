# 2390. Removing Stars From a String

**Difficulty:** Medium · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/removing-stars-from-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each `*` in the string deletes itself together with the nearest letter to its left that is still present. Return what remains after all stars are processed (the input guarantees every star has a letter to delete).

## Idea

A star always cancels the most recent surviving letter: last in, first out. Keep the surviving letters on a stack; a letter is pushed, a star pops. What is left on the stack, bottom to top, is the answer. Removing characters from the middle of a string one by one would cost O(n) each time, the stack makes every step O(1).

## Steps

1. Start with an empty stack (a list or string builder).
2. For each character: if it is `*`, pop the top; otherwise push it.
3. Join the stack from bottom to top and return it.

## Complexity

- **Time:** O(n), one push or pop per character.
- **Space:** O(n) for the stack (which is also the output).
