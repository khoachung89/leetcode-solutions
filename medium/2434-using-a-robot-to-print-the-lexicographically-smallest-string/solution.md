# 2434. Using a Robot to Print the Lexicographically Smallest String

**Difficulty:** Medium · **Tags:** Hash Table, String, Stack, Greedy · [Problem on LeetCode](https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot holds a string `t` that starts empty. It may move the first character of `s` to the end of `t`, or move the last character of `t` onto the paper. Once both strings are empty, the paper should read the lexicographically smallest possible string; return it.

## Idea

`t` behaves like a stack. At any moment the next written character is either the top of the stack or something still in `s` that we have not pushed yet. If the top is no larger than the smallest character left in `s`, writing it now cannot hurt: nothing later could put a smaller character in this position. If the top is larger, we should keep pushing, because a smaller character is still coming. Precomputing the minimum of every suffix of `s` makes this test O(1).

## Steps

1. Build `suffixMin[i]`, the smallest character of `s[i:]`, with a sentinel larger than `'z'` for the empty suffix.
2. For each index `i`: push `s[i]`; then while the stack is not empty and its top is `<= suffixMin[i + 1]`, pop it to the output.
3. The sentinel guarantees the stack is empty after the last character; return the output.

## Complexity

- **Time:** O(n), every character is pushed and popped once.
- **Space:** O(n) for the suffix minimums and the stack.
