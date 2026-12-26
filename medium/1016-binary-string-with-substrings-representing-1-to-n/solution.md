# 1016. Binary String With Substrings Representing 1 To N

**Difficulty:** Medium · **Tags:** Hash Table, String, Bit Manipulation, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary string `s` and an integer `n`, decide whether the binary form of every integer from 1 to `n` appears somewhere in `s` as a substring.

## Idea

Turn the question around: instead of searching `s` for each of the `n` numbers, list the numbers `s` can spell. A substring that starts with `1` and is at most 30 bits long is a number below 2^30, above the limit for `n`. From each start position extend to the right, building the value bit by bit, stop once it passes `n`, and put every value in a set. The answer is true exactly when the set holds `n` values (all of `1..n`). Since there are at most `30 * len(s)` such substrings, a large `n` is rejected naturally.

## Steps

1. Create an empty set.
2. For every index `i` with `s[i] == '1'`, extend `j` from `i` for at most 30 characters, building `value = 2 * value + bit`.
3. Stop extending when `value > n`; otherwise add it to the set.
4. Return whether the set size equals `n`.

Starts at a `0` are skipped because a leading zero only spells a number already found from the next `1`.

## Complexity

- **Time:** O(30 * |s|).
- **Space:** O(30 * |s|) for the set.
