# 1156. Swap For Longest Repeated Character Substring

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/swap-for-longest-repeated-character-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may swap two characters of a string at most once. Return the length of the longest block of one repeated character you can end up with.

## Idea

Compress the string into runs of equal characters, and count how many times each character occurs in total. A single swap can help a character `c` in only two ways:

1. **Extend one run** of `c` by one, by moving another `c` next to it: length `run + 1`, but only if some `c` exists outside the run, so cap it at `total[c]`.
2. **Join two runs** of `c` separated by exactly one other character (pattern `ccc x ccc`): swap the `x` with a `c` from elsewhere for `left + right + 1`. If there is no third `c`, the swap must use one of the two runs' own characters, which gives `left + right`. Both cases are `min(left + right + 1, total[c])`.

The answer is the best value over all runs and all such one-character gaps. Doing nothing (`run` alone) is covered because `min(run + 1, total[c]) >= run`.

## Steps

1. Count every character.
2. Split the string into runs `(char, length)`.
3. For each run, update the answer with `min(length + 1, total[char])`.
4. For each run of length 1 whose neighbours are runs of the same character, update the answer with `min(left + right + 1, total[thatChar])`.
5. Return the answer.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the runs (O(1) extra for the 26 counts).
