# 946. Validate Stack Sequences

**Difficulty:** Medium · **Tags:** Array, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/validate-stack-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the order values are pushed onto an initially empty stack and a proposed order in which they are popped (all values distinct), decide whether some interleaving of pushes and pops produces exactly that pop order.

## Idea

Just run a real stack. Whenever the top equals the next value that must be popped, pop it right away: waiting cannot help, because anything pushed later would sit on top of it and block it. If every value in the pop order gets popped, the sequence is valid.

## Steps

1. Keep a stack and an index `j` into `popped`.
2. For each value in `pushed`: push it, then pop while the top equals `popped[j]`, advancing `j`.
3. Return whether `j` reached the end of `popped`.

## Complexity

- **Time:** O(n), each value is pushed and popped at most once.
- **Space:** O(n) for the stack.
