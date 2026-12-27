# 2124. Check if All A's Appears Before All B's

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds only the letters `a` and `b`. Decide whether every `a` stands to the left of every `b` (a string with only one of the two letters also counts).

## Idea

The string is fine exactly when it looks like `a...ab...b`. If some `a` stands after some `b`, then somewhere between them the letters switch from `b` to `a`, so the two-letter block `"ba"` appears. Conversely, `"ba"` is itself a violation. So the answer is simply "the string does not contain `ba`".

## Steps

1. Return whether `"ba"` is absent from `s`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
