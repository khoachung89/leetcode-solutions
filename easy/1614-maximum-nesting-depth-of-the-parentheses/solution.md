# 1614. Maximum Nesting Depth of the Parentheses

**Difficulty:** Easy · **Tags:** String, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a well-formed expression with digits, operators and parentheses, return how deeply the parentheses are nested at their deepest point.

## Idea

A stack of open brackets would work, but we never need what is on the stack, only its height. A single counter does the job: `(` raises it, `)` lowers it, and the answer is the highest value it ever reaches. Other characters are ignored.

## Steps

1. Set `depth = 0` and `best = 0`.
2. For each character: on `(`, increase `depth` and update `best`; on `)`, decrease `depth`.
3. Return `best`.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1).
