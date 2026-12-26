# 1111. Maximum Nesting Depth of Two Valid Parentheses Strings

**Difficulty:** Medium · **Tags:** String, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a balanced parentheses string, label each character 0 or 1. Reading only the 0-characters must give a balanced string, and so must reading only the 1-characters. Among all such labelings, pick one where the deeper of the two strings is as shallow as possible. Any labeling that reaches that minimum is accepted.

## Idea

If the whole string reaches depth `D`, no split can do better than `ceil(D / 2)`: at the deepest point there are `D` open brackets at once, and one of the two strings must hold at least half of them.

That bound is reached by dealing the nesting levels out alternately. Give every pair of brackets that sits on an odd level to one string and every pair on an even level to the other. Each string still contains whole matched pairs, so it stays balanced, and its levels are every other level of the original, so its depth is about `D / 2`.

The level of a pair is easy to track with a running counter: for `(`, increase the counter first and use the new value; for `)`, use the current value and then decrease it. That way a `(` and its matching `)` see the same number, and the label is that number modulo 2.

## Steps

1. Set `depth = 0` and an empty answer list.
2. For each `(`: increase `depth`, append `depth % 2`.
3. For each `)`: append `depth % 2`, then decrease `depth`.
4. Return the answer.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1) besides the output.
