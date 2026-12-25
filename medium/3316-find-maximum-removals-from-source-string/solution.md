# 3316. Find Maximum Removals From Source String

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-removals-from-source-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some positions of `source` may be deleted (those in `targetIndices`), one at a time, but after every deletion `pattern` must still be a subsequence of what remains. Return the largest number of deletions possible.

## Idea

Turn it around: choose which characters of `source` are kept to spell out `pattern`; every other position in `targetIndices` can then be deleted freely. So we want an embedding of `pattern` into `source` that uses as few deletable positions as possible, or equivalently, leaves as many of them unused as possible.

Let `dp[j]` be the largest number of deletable positions left unused among the characters seen so far, while they spell the first `j` pattern characters. For a new character `source[i]` (deletable or not, `t = 1` or `0`): either it is not used, so `dp[j] + t`, or, if it equals `pattern[j-1]`, it is used as that character, giving `dp[j-1]`. Going through `j` from right to left lets one array hold both layers.

## Steps

1. Mark deletable positions; set `dp[0] = 0` and `dp[j] = -infinity` for `j > 0`.
2. For each `i`, for `j = m .. 1`: `skip = dp[j] + t`; if `source[i] == pattern[j-1]` then `dp[j] = max(skip, dp[j-1])`, else `dp[j] = skip`. Then `dp[0] += t`.
3. Return `dp[m]`.

## Complexity

- **Time:** O(n · m).
- **Space:** O(n + m).
