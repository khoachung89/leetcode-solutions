# 2546. Apply Bitwise Operations to Make Strings Equal

**Difficulty:** Medium · **Tags:** String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation picks two positions of a binary string and replaces their bits with their OR and their XOR. Decide whether repeated operations can turn `s` into `target` (both have the same length).

## Idea

Check the four bit pairs: `(0,0)` stays `(0,0)`; `(1,0)` or `(0,1)` gives `(1,1)`; `(1,1)` gives `(1,0)`. So a string with at least one `1` can create new ones (pair a `1` with a `0`) and remove ones (pair two `1`s), but can never lose its last `1`; a string of all zeros can never get a `1`. With at least one `1` any arrangement with at least one `1` is reachable. Hence the answer is simply whether both strings contain a `1`, or both do not.

## Steps

1. Check whether `s` contains `'1'`.
2. Check whether `target` contains `'1'`.
3. Return whether the two checks agree.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
