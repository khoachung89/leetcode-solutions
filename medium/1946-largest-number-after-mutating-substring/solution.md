# 1946. Largest Number After Mutating Substring

**Difficulty:** Medium · **Tags:** Array, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/largest-number-after-mutating-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A digit string and a table `change` that maps each digit 0-9 to a replacement digit are given. You may pick one contiguous block (or none) and replace every digit in it through the table. Return the largest number you can get, as a string of the same length.

## Idea

Numbers of equal length compare by their first differing digit, so the leftmost improvement wins over anything further right.

- **Where to start:** at the first position whose digit strictly grows under the table. Starting earlier would either do nothing or make an earlier digit smaller; starting later gives up that leftmost gain.
- **Where to stop:** keep going while the table does not shrink the digit (equal is harmless and keeps the block open for later gains). Stop at the first digit that would get smaller, since including it would lower the number at that position, and the block must stay contiguous.

## Steps

1. Skip positions where `change[d] <= d`.
2. From the first position with `change[d] > d`, replace digits while `change[d] >= d`.
3. Stop at the first `change[d] < d` (or the end) and return the string.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the mutable copy of the digits.
