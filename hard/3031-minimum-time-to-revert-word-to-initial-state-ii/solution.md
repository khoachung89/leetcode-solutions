# 3031. Minimum Time to Revert Word to Initial State II

**Difficulty:** Hard · **Tags:** String, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each second the first `k` characters of `word` are dropped and any `k` characters are appended at the end. Find the smallest positive number of seconds after which the string can be the original `word` again.

## Idea

After `t` seconds the first `n - t·k` characters of the current string are exactly `word[t·k:]`; everything after them was written by us and can be chosen freely. So the string can equal `word` at time `t` exactly when `word[t·k:]` is a prefix of `word`, or when `t·k ≥ n` (nothing of the original is left). Whether a suffix is also a prefix is one lookup in the Z-array: `z[i] == n - i`.

## Steps

1. Build the Z-array of `word` in linear time.
2. For `t = 1, 2, ...` while `t·k < n`: if `z[t·k] == n - t·k`, return `t`.
3. Otherwise return the first `t` with `t·k ≥ n`, i.e. `ceil(n / k)`.

## Complexity

- **Time:** O(n) for the Z-array plus O(n / k) checks.
- **Space:** O(n) for the Z-array.
