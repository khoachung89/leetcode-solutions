# 2767. Partition String Into Minimum Beautiful Substrings

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a binary string into the fewest pieces such that every piece starts with `1` and, read as a binary number, is a power of 5. Return that number of pieces, or `-1` if no such cut exists.

## Idea

The string is at most 15 characters, so a piece is below 2^15 and only seven powers of 5 fit: 1, 5, 25, 125, 625, 3125 and 15625. Put them in a set. Then this is a classic "split a string into valid words with the fewest words" problem: `dp[i]` is the fewest pieces covering the first `i` characters. From every reachable cut `j` that starts with a `1`, extend a piece to the right while building its value bit by bit, and whenever the value is in the set, relax `dp[i + 1]`.

## Steps

1. Build the set of powers of 5 below 2^15.
2. `dp[0] = 0`, every other entry "infinite".
3. For each `j` with `dp[j]` finite and `s[j] == '1'`: walk `i` from `j` to the end, keep `value = value * 2 + bit`, and if `value` is a power of 5 set `dp[i + 1] = min(dp[i + 1], dp[j] + 1)`.
4. Return `dp[n]`, or `-1` if it stayed infinite.

## Complexity

- **Time:** O(n^2), each pair (start, end) once.
- **Space:** O(n) for the table.
