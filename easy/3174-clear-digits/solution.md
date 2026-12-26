# 3174. Clear Digits

**Difficulty:** Easy · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/clear-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string mixes lowercase letters and digits. Repeatedly delete a digit together with the closest letter on its left until no digit is left, and return what remains.

## Idea

Reading left to right, a digit always removes the most recently seen letter that is still alive. "Most recent survivor" is exactly what a stack gives: push letters, and on a digit pop the top. The stack at the end, read bottom to top, is the answer. The input guarantees a letter is always available to pop.

## Steps

1. For each character: a letter is pushed, a digit pops the top letter.
2. Join the stack into a string.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stack.
