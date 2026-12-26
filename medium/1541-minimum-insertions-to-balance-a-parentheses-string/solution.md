# 1541. Minimum Insertions to Balance a Parentheses String

**Difficulty:** Medium · **Tags:** String, Stack, Greedy, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In this variant every `(` must be closed by two consecutive `)` that come after it. Count the fewest brackets to insert so that a given string becomes balanced in this sense.

## Idea

Scan left to right with one counter, the number of `(` still waiting to be closed (a stack of identical items is just a count). A `)` is only meaningful as part of a `))` pair, so read closers in pairs: if the next character is also `)`, the pair is complete; otherwise a `)` has to be inserted right there, since the string can only be fixed by insertions and nothing later can complete this lone closer. A complete pair then closes the most recent waiting `(`, or, if none is waiting, a `(` must be inserted before it. At the end each waiting `(` still needs two `)`.

## Steps

1. `open = 0`, `inserted = 0`, index `i = 0`.
2. On `(`: `open += 1`, advance by one.
3. On `)`: if `s[i + 1]` is `)`, advance by two; otherwise `inserted += 1` and advance by one. Then if `open > 0`, `open -= 1`, else `inserted += 1`.
4. Return `inserted + 2 · open`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
