# 32. Longest Valid Parentheses

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/longest-valid-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of `(` and `)` characters, return the length of the longest contiguous piece of it that is a correctly balanced bracket sequence.

## Idea

The usual bracket-matching stack can measure lengths if it stores **indices** instead of characters. Keep this invariant:

- The bottom of the stack is the index of the last position that *cannot* be part of a valid run (initially the sentinel `-1`, "just before the string").
- Above it are the indices of `(` that are still waiting for a partner.

When a `)` arrives, pop. If the stack still has something, the top is the index just before the current valid run, so the run that ends here has length `i - top`. If the stack became empty, this `)` had no partner: it becomes the new barrier, so push its index.

Example `")()())"`: the first `)` becomes the barrier at 0; `()` then gives `2 - 0 = 2`, `()()` gives `4 - 0 = 4`; the last `)` becomes a new barrier. Answer 4.

(A dynamic-programming solution with `dp[i]` = longest valid run ending at `i`, or a two-pass counter scan, also work in O(n); the stack version is the easiest to reason about.)

## Steps

1. `stack = [-1]`, `best = 0`.
2. For each index `i`:
   - If `s[i] == '('`, push `i`.
   - Otherwise pop. If the stack is now empty, push `i` (new barrier). Else `best = max(best, i - stack.top)`.
3. Return `best`.

## Complexity

- **Time:** O(n), each index is pushed and popped at most once.
- **Space:** O(n) for the stack.
