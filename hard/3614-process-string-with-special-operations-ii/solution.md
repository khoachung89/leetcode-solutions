# 3614. Process String with Special Operations II

**Difficulty:** Hard · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/process-string-with-special-operations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same rules as problem 3612 (a letter appends, `*` deletes the last character, `#` doubles the result, `%` reverses it), but the string is long and the result can reach about `10^15` characters. Return only the character at index `k` of the final result, or `'.'` if `k` is out of range.

## Idea

The result is far too long to build, but its **length** after every step is cheap to track: `+1` for a letter, `-1` (not below 0) for `*`, `×2` for `#`, unchanged for `%`. The problem guarantees the final length stays within `10^15`; since at most `n` deletions happen, intermediate lengths stay in 64-bit range too.

Then follow index `k` backwards through the steps, asking "where was this character before the step?":

- `#` (length `L` before): if `k >= L` the character is in the copy, so it came from `k - L`;
- `%` (length `L` before): it came from `L - 1 - k`;
- `*`: deleting the last character does not move the others, and `k` is a valid index afterwards, so nothing changes;
- a letter appended at position `L`: if `k == L`, this letter is the answer; otherwise `k < L` and it was already there.

Because `k` is always a valid index of the current result, the walk is guaranteed to stop at some letter.

## Steps

1. Forward pass: record the length after each step. If `k >= final length`, return `'.'`.
2. Backward pass from the last step: update `k` with the rules above; return the letter when `k` equals the length before its append.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the lengths.
