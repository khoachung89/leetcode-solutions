# 22. Generate Parentheses

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Backtracking, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/generate-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a given `n`, list every string of `n` opening and `n` closing round brackets that is correctly balanced.

## Idea

Generating all 2²ⁿ strings and filtering them is wasteful. Instead, build the string left to right and only ever make a move that keeps the prefix valid:

- An `(` can be added while fewer than `n` have been used.
- A `)` can be added only while it has an unmatched `(` to close, i.e. `closed < opened`.

Every path that obeys these two rules and reaches length `2n` is a balanced string, and every balanced string is reached by exactly one path, so there is no filtering and no duplicates.

## Steps

1. `backtrack(opened, closed)` with a shared `path` buffer.
2. If the path has length `2n`, save it and return.
3. If `opened < n`: append `(`, recurse with `opened + 1`, remove it.
4. If `closed < opened`: append `)`, recurse with `closed + 1`, remove it.
5. Start with `backtrack(0, 0)`.

## Complexity

- **Time:** O(Cₙ · n), where Cₙ (the n-th Catalan number, roughly 4ⁿ / n^1.5) is the number of answers, each of length 2n.
- **Space:** O(n) for the recursion and path, besides the output.
