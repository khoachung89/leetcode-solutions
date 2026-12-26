# 155. Min Stack

**Difficulty:** Medium · **Tags:** Stack, Design · [Problem on LeetCode](https://leetcode.com/problems/min-stack/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a stack that, besides the usual push, pop and top, can report its smallest element, with every operation in constant time.

## Idea

The minimum of a stack only depends on what lies at or below the top. So when we push a value we can also record the minimum of everything up to and including it. Popping removes that record along with the value, and the entry underneath already knows the minimum of the shorter stack.

## Steps

1. Keep one stack of pairs `(value, minSoFar)`.
2. `push(val)`: `minSoFar` is `val` on an empty stack, else `min(val, top.minSoFar)`; push the pair.
3. `pop()`: remove the top pair.
4. `top()`: the value of the top pair; `getMin()`: its `minSoFar`.

## Complexity

- **Time:** O(1) for every operation.
- **Space:** O(n) for n stored values (two numbers per entry).
