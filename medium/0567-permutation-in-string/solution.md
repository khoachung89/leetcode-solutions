# 567. Permutation in String

**Difficulty:** Medium · **Tags:** Hash Table, Two Pointers, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/permutation-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some rearrangement of `s1` appears as a contiguous substring of `s2` (both lowercase letters).

## Idea

A substring is a rearrangement of `s1` exactly when it has the same letter counts. Every candidate substring has length `len(s1)`, so slide a window of that fixed size over `s2`. Keep `need[ch] = count in s1 - count in window` and a counter `diff` of letters where `need` is not zero. Moving the window changes two entries, and `diff` can be updated in O(1), so we never compare all 26 counts.

## Steps

1. If `s1` is longer than `s2`, return false.
2. Fill `need` from `s1` (+1) and the first window of `s2` (-1); set `diff` to the number of non-zero entries. If it is 0, return true.
3. For each next position `i`: the letter `s2[i]` enters (`need -= 1`) and `s2[i - k]` leaves (`need += 1`). For each change, if the entry was 0 increase `diff`; if it becomes 0 decrease `diff`.
4. Return true as soon as `diff == 0`; return false after the last window.

## Complexity

- **Time:** O(len(s1) + len(s2)).
- **Space:** O(1), 26 counters.
