# 3438. Find Valid Pair of Adjacent Digits in String

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string holds digits 1-9. Find the first spot where two neighbouring digits differ and each of them occurs in the whole string exactly as many times as its own value; return that two-character piece, or an empty string if there is none.

## Idea

The condition on each digit only depends on global counts, so count every digit once, then walk the neighbouring pairs from the left and return the first one that passes all three tests.

## Steps

1. Count how often each digit appears.
2. For each `i`, look at `s[i]` and `s[i + 1]`: they must differ, and `count[d] == d` must hold for both.
3. Return the first such pair, else `""`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (ten counters).
