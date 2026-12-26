# 481. Magical String

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/magical-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There is a unique infinite string of 1s and 2s that describes itself: if you write down the lengths of its runs of equal digits, you get the string again. It starts `1 2 2 1 1 2 1 2 2 1 2 2 ...`. Count the 1s among its first `n` digits.

## Idea

The string can be produced by reading it while writing it. Start from `1 2 2`. A **read** pointer walks through the string; the digit under it is the length of the next run to write, and runs alternate between 1s and 2s (the next run uses the digit that is not at the current end). Because each run is at least 1 long, the write end always stays ahead of the read pointer, so the digit we read has already been written. This is the two-pointer pattern of a "slow reader" and a "fast writer" on the same array.

## Steps

1. `s = [1, 2, 2]`, `read = 2`.
2. While `len(s) < n`: let `next = 3 - last digit`; append `s[read]` copies of `next`; move `read` forward.
3. Count the 1s among the first `n` digits (the last run may overshoot `n` by one digit).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the generated digits.
