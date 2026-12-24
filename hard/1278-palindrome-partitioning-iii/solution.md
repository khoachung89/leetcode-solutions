# 1278. Palindrome Partitioning III

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/palindrome-partitioning-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may change any letters of a lowercase string, then must cut it into exactly `k` non-empty consecutive pieces that are all palindromes. Return the fewest letter changes that make this possible.

## Idea

The problem splits into two independent layers.

1. **Cost of one piece.** Turning `s[i..j]` into a palindrome needs one change per mismatched mirror pair, and that is enough (copy one letter of each pair onto the other). Mirror pairs nest: `cost[i][j] = cost[i+1][j-1] + (s[i] != s[j])`, so all O(n²) costs come from a table filled by increasing length.
2. **Where to cut.** Let `dp[p][j]` be the fewest changes to cut the first `j` letters into `p` pieces. The last piece is some `s[i..j-1]`, and the first `i` letters must hold `p - 1` pieces: `dp[p][j] = min over i of dp[p-1][i] + cost[i][j-1]`, with `i >= p - 1` so every earlier piece stays non-empty. The base row is `dp[1][j] = cost[0][j-1]`, and the answer is `dp[k][n]`.

Because changes inside one piece never affect another piece, the two layers combine by simple addition. Each layer of `dp` only needs the one before it.

## Steps

1. Fill `cost[i][j]` by increasing length (lengths 0 and 1 cost 0).
2. Set `dp[j] = cost[0][j-1]` for one piece.
3. For `parts = 2..k`, compute a new row: for `j = parts..n`, take the minimum of `dp[i] + cost[i][j-1]` for `i = parts-1..j-1`.
4. Return `dp[n]`.

## Complexity

- **Time:** O(n²) for the costs plus O(k · n²) for the cuts.
- **Space:** O(n²) for the cost table, O(n) for the rows.
