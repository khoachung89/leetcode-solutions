# 3144. Minimum Substring Partition of Equal Character Frequency

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the string into the fewest pieces such that, inside each piece, every letter that appears does so the same number of times.

## Idea

Classic partition DP: `dp[i]` is the answer for the prefix of length `i`, and `dp[i] = min(dp[j] + 1)` over all `j` where `s[j..i)` is balanced.

The trick is testing "balanced" in O(1) while the last piece grows one letter to the left at a time. Keep the letter counts, the number of distinct letters and the largest count. A piece of length `L` is balanced exactly when `largest * distinct == L`: the counts sum to `L`, each is at most `largest`, so equality forces every count to equal `largest`.

## Steps

1. `dp[0] = 0`, every other `dp[i]` starts at `n`.
2. For each end `i` from 1 to `n`, reset the counters and let `j` run from `i - 1` down to 0, adding `s[j]`.
3. Update `distinct` and `largest`; if `largest * distinct == i - j`, try `dp[j] + 1`.
4. Return `dp[n]`.

## Complexity

- **Time:** O(n²), constant work per pair `(j, i)`.
- **Space:** O(n) for `dp` plus 26 counters.
