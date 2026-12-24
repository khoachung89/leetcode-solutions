# 1531. String Compression II

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/string-compression-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string is shortened by run-length encoding (a run of one character stays as the bare letter, a longer run becomes the letter followed by its count). We may delete at most `k` characters first; return the smallest possible encoded length.

## Idea

Deleting characters can merge runs that were split (`aabaa` with the `b` removed becomes one run of four), so a greedy choice per run does not work. Instead, look at the first character still in play, `s[i]`. Either we delete it, or we keep it and it starts a run. If it starts a run, decide how far that run reaches: scan `j` forward, keep every character equal to `s[i]` and delete every other one in between. The run's cost depends only on how many copies it holds, and what remains after `j` is the same problem on a suffix. That gives a DP over `(i, deletions left)`.

The encoded length of a run of `c` letters is 1 for `c = 1`, 2 for `c < 10`, 3 for `c < 100` and 4 for `c = 100`.

## Steps

1. `dp[i][r]` is the best encoded length of `s[i:]` with at most `r` deletions; `dp[n][r] = 0`.
2. Fill `i` from `n - 1` down to 0, for every `r`:
   - option "delete `s[i]`": `dp[i + 1][r - 1]` if `r > 0`;
   - option "keep `s[i]`": walk `j` from `i`, counting `same` (characters equal to `s[i]`) and `deleted` (the others). Stop once `deleted > r`. Each `j` gives `runLen(same) + dp[j + 1][r - deleted]`.
3. `dp[i][r]` is the minimum of all options; the answer is `dp[0][k]`.

Stopping the run at a character equal to `s[i]` is never worse than stopping it just before one, so trying every `j` covers the optimal choice.

## Complexity

- **Time:** O(n² · k), at most 100 · 100 · 100 operations.
- **Space:** O(n · k) for the table.
