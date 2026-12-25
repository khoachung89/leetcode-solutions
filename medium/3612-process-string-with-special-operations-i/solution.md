# 3612. Process String with Special Operations I

**Difficulty:** Medium · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/process-string-with-special-operations-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Read a string of lowercase letters and the symbols `*`, `#`, `%` from left to right while building a result: a letter is appended, `*` deletes the last character (if any), `#` appends a copy of the whole result to itself, and `%` reverses the result. Return the final result.

## Idea

The input is short, so just do what each character says on a mutable list of characters. The only things to watch: `*` on an empty result does nothing, and `#` must copy the result as it was **before** appending (take a snapshot, e.g. `res + res`).

## Steps

1. Start with an empty list.
2. For each character apply its rule: append, pop if non-empty, double, or reverse.
3. Join the list.

## Complexity

- **Time:** O(final work), which is O(n · |result|); tiny for the given limits.
- **Space:** O(|result|).
