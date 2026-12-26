# 880. Decoded String at Index

**Difficulty:** Medium · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/decoded-string-at-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An encoded string is decoded left to right: a letter is appended to the tape, a digit `d` replaces the tape with `d` copies of itself. Return the `k`-th letter (1-indexed) of the decoded tape, which can be astronomically long.

## Idea

Never build the tape; track only its length. Walk forward until the length first reaches `k`. Then walk backward, undoing each step. After a digit `d`, the tape is `d` copies of a shorter tape of length `size / d`, so position `k` is the same letter as position `k mod (size / d)`; reducing `k` with `k %= size` at every step keeps it inside the current prefix. When `k % size == 0` at a letter, `k` points at the last character of the current prefix, which is exactly that letter.

## Steps

1. Forward: `size = 0`; for each character, `size *= d` for a digit or `size += 1` for a letter; stop at the first index where `size >= k`.
2. Backward from that index: `k %= size`; if `k == 0` and the character is a letter, return it; otherwise undo the step (`size /= d` or `size -= 1`).

Stopping the forward pass early keeps `size` below `9 * k`, so it fits in a 64-bit integer (and exactly in a JavaScript double).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
