# 2810. Faulty Keyboard

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/faulty-keyboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Typing a string on a broken keyboard: every `'i'` reverses the text typed so far instead of printing itself, and every other character is appended. Return the final text.

## Idea

Reversing the whole text at each `'i'` costs O(n) per reversal, O(n²) overall. Instead, never reverse: remember a flag saying whether the stored text is currently read backwards. Appending to the end of a backwards text is the same as adding to the front of the stored one, so we need a buffer that grows at both ends (a deque, or two lists: one for the front, kept in reverse order, and one for the back). Only at the end, if the flag is set, do we reverse once.

## Steps

1. Keep `front`, `back` and `flipped = false`.
2. For each character: if it is `'i'`, toggle `flipped`; else push it onto `front` when flipped, onto `back` otherwise.
3. Build `reverse(front) + back`; reverse that once more if `flipped` is still set.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the buffer.
