# 2901. Longest Unequal Adjacent Groups Subsequence II

**Difficulty:** Medium · **Tags:** Array, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each word has a group label. Pick words in their original order so that every two neighbours in the pick have different labels, the same length, and differ in exactly one position. Return a longest such pick; any longest one is accepted.

## Idea

Unlike part I, the rule now depends on the actual pair of words, so runs no longer help. It is the shape of Longest Increasing Subsequence: "word `j` may come right before word `i`" is a fixed compatibility test, and we want the longest chain of compatible indexes going left to right. Let `dp[i]` be the length of the longest valid chain that ends at word `i`; it is 1 plus the best `dp[j]` over compatible `j < i`. Store which `j` gave the best value (`parent[i]`) so the chain can be rebuilt from its last word.

Checking compatibility is cheap: compare group labels first, then lengths, then count mismatches and stop at the second one.

## Steps

1. Set `dp[i] = 1` and `parent[i] = -1` for every word.
2. For each `i` and each `j < i`: if the groups differ, the lengths match and the words differ in exactly one character, and `dp[j] + 1 > dp[i]`, set `dp[i] = dp[j] + 1` and `parent[i] = j`.
3. Start at the index with the largest `dp`, follow `parent` back to -1, and reverse the collected words.

## Complexity

- **Time:** O(n^2 * L), where L is the word length (at most 10).
- **Space:** O(n) for `dp` and `parent`.
