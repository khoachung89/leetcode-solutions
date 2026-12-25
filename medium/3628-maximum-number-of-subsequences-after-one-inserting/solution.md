# 3628. Maximum Number of Subsequences After One Inserting

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Insert at most one uppercase letter anywhere in `s` to maximise the number of subsequences equal to `"LCT"`, and return that maximum.

## Idea

Only inserting `L`, `C` or `T` can help, and for each the best position is easy to see:
- an `L` is best at the very front; it adds one `LCT` for every `CT` subsequence of `s`;
- a `T` is best at the very end; it adds one for every `LC` subsequence;
- a `C` at a position adds (L's before it) times (T's after it); try every gap.

The answer is the existing `LCT` count plus the largest of these three gains. All counts come from prefix and suffix tallies in linear time.

## Steps

1. One left-to-right pass: count `L`, `LC` and `LCT` subsequences, and at every gap (including the end) update the best `L_before * T_after`.
2. One right-to-left pass: count `CT` subsequences.
3. Return `LCT + max(CT, LC, bestC)` as a 64-bit value.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
