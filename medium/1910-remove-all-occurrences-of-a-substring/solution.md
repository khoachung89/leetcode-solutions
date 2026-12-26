# 1910. Remove All Occurrences of a Substring

**Difficulty:** Medium · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly delete the leftmost occurrence of `part` from `s` until `part` no longer appears, and return what is left.

## Idea

Deleting a piece can glue its neighbours into a new occurrence, which is why a single pass of "find and delete" is not enough. Restarting the search from the beginning after every deletion costs O(n^2 / m) searches. Instead, read `s` left to right into a stack (the part of the answer built so far). Any new occurrence must end at the character just pushed, so after each push we only check whether the top `len(part)` characters spell `part`, and pop them if so. The leftmost occurrence is always completed first while reading left to right, so this produces the same result as the repeated leftmost deletion.

## Steps

1. Keep a character stack `out`.
2. For each character of `s`, push it.
3. If the stack has at least `k = len(part)` characters, the pushed character equals the last character of `part`, and the top `k` characters equal `part`, pop `k` characters.
4. Return the stack as a string.

## Complexity

- **Time:** O(n * m) in the worst case, where `n = len(s)` and `m = len(part)` (each push may trigger one comparison of length `m`). KMP states stored per stack position would make it O(n + m).
- **Space:** O(n) for the stack.
