# 1320. Minimum Distance to Type a Word Using Two Fingers

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Capital letters sit on a keyboard grid six keys wide (`A` at row 0 column 0, then left to right, top to bottom). Typing a word with two fingers, each move costs the Manhattan distance between keys, and each finger's first press is free. Find the smallest total cost.

## Idea

A full state would be (position in the word, finger 1, finger 2). But right after typing letter `i`, one of the two fingers is certainly resting on `word[i]`. So the only unknown is where the **other** finger is: one of 26 letters, or not placed yet. That gives 27 states per position.

From state "other finger on `o`" there are two choices for the next letter `c`:

- the finger on the previous letter moves to `c`; the other finger stays on `o`;
- the other finger moves from `o` to `c` (free if it was never placed); now the idle finger is the one on the previous letter.

## Steps

1. Map letters to 0..25; key `p` sits at `(p // 6, p % 6)`. Use index 26 for "not placed"; distance from it is 0.
2. `dp[FREE] = 0`, every other entry infinity (after the first letter, typed for free).
3. For each next letter `cur` after `prev`, build `nxt`: for each `o`, update `nxt[o]` with `dp[o] + dist(prev, cur)` and `nxt[prev]` with `dp[o] + dist(o, cur)`.
4. The answer is the minimum of `dp` after the last letter.

## Complexity

- **Time:** O(27 * n), constant work per state per letter.
- **Space:** O(27), two small arrays.
