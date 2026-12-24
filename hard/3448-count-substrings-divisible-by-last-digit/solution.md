# 3448. Count Substrings Divisible By Last Digit

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-divisible-by-last-digit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings of a digit string whose last digit is non-zero and divides the number the substring spells.

## Idea

Fix the divisor `d` (1..9). For all substrings ending at position `p`, we only need their values modulo `d`. Appending digit `x` maps remainder `r` to `(10r + x) mod d`, and the digit alone starts a new substring with remainder `x mod d`. So keep, for every `d`, a small table `cnt[d][r]` of how many substrings ending here have remainder `r`. When the current digit `x` is non-zero, the substrings ending here that count are exactly `cnt[x][0]`.

## Steps

1. `cnt[d]` is an array of `d` zeros for `d = 1..9`.
2. For each digit `x`: for every `d`, build the new table from the old one by `r -> (10r + x) mod d`, then add 1 at `x mod d`.
3. If `x > 0`, add `cnt[x][0]` to the answer.

## Complexity

- **Time:** O(45 n) (the tables have 1 + 2 + ... + 9 entries).
- **Space:** O(1).

The count can exceed 2^31, so C# returns `long`, as on LeetCode.
