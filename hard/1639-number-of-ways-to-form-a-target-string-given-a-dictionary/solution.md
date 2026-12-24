# 1639. Number of Ways to Form a Target String Given a Dictionary

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All words have the same length. Build `target` letter by letter, taking each letter from some word at some column, where the columns used must strictly increase from one letter to the next. Count the ways modulo 10^9 + 7.

## Idea

Which word a letter comes from never matters for later choices; only the column does. So compress the words into `count[k][c]`, the number of words with letter `c` in column `k`. Then it is a subsequence-counting DP over columns: column `k` either supplies the next target letter (in `count[k][target[j]]` ways) or is skipped.

## Steps

1. Build `count[k][c]` from all words.
2. `dp[j]` = ways to form the first `j` letters of `target` from the columns processed so far; `dp[0] = 1`.
3. For each column `k`, for `j` from `min(k + 1, len(target))` down to 1: `dp[j] += dp[j-1] · count[k][target[j-1]]` (mod). Going downward makes each column used at most once in a way, as in a 0/1 knapsack.
4. Return `dp[len(target)]`.

## Complexity

- **Time:** O(W·L + L·T), where W is the number of words, L their length and T the target length.
- **Space:** O(26·L + T).
