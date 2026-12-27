# 1869. Longer Contiguous Segments of Ones than Zeros

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary string, decide whether its longest unbroken block of `1`s is strictly longer than its longest unbroken block of `0`s (a character that never occurs has a longest block of 0).

## Idea

Walk the string once and keep the length of the run that ends at the current character: it grows by one when the character repeats and resets to 1 when it changes. Record the largest run seen for each character.

## Steps

1. `best = [0, 0]`, `run = 0`.
2. For each position, set `run` to `run + 1` if the character equals the previous one, else 1, and update `best` for that character.
3. Return `best['1'] > best['0']`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
