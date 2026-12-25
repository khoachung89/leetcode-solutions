# 3561. Resulting String After Adjacent Removals

**Difficulty:** Medium · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/resulting-string-after-adjacent-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly delete the leftmost pair of neighbouring letters that are next to each other in the alphabet (with `a` and `z` also counted as neighbours) until no such pair is left, and return what remains.

## Idea

This is bracket-style cancellation. Process letters left to right with a stack: if the new letter and the top of the stack are alphabet neighbours, they form the leftmost removable pair at that moment, so pop; otherwise push. Everything on the stack already has no removable pair, so the order of removals matches the leftmost rule.

## Steps

1. Scan the string with a stack.
2. If the stack top and the current letter differ by 1 or 25, pop; otherwise push.
3. Join the stack.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
