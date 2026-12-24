# 2911. Minimum Changes to Make K Semi-palindromes

**Difficulty:** Hard · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the string into exactly `k` consecutive pieces and change as few letters as possible so that every piece becomes a semi-palindrome: a piece of length `L` qualifies when some proper divisor `d` of `L` (`1 <= d < L`) splits its positions by remainder modulo `d` into groups that each read the same forwards and backwards. A piece of length 1 never qualifies.

## Idea

Two independent layers.

1. **Cost of one piece.** For a fixed divisor `d`, each remainder class is a short string; making it a palindrome costs one change per mismatched mirror pair. Take the cheapest divisor. Doing this for every substring is O(n^2) substrings times the sum over divisors of `L / 2` pairs each, which is small for `n <= 200` because lengths have few divisors.
2. **Partition DP.** `dp[p][j]` is the cheapest way to cut the prefix of length `j` into `p` pieces: try every start `i` of the last piece (it needs at least two letters) and add `cost[i][j-1]`.

## Steps

1. List the proper divisors of every length `2..n`.
2. For every substring `s[i..j]` of length at least 2, compute the cheapest divisor cost by counting mismatched mirror pairs in each remainder class.
3. `dp[0][0] = 0`; for `p = 1..k` and `j = 2p..n`, `dp[p][j] = min(dp[p-1][i] + cost[i][j-1])` over `i` from `2(p-1)` to `j-2`.
4. Return `dp[k][n]`.

## Complexity

- **Time:** O(n^2 * D * n / 2) for the cost table, where `D` is the largest divisor count (at most a dozen here), plus O(k * n^2) for the DP.
- **Space:** O(n^2 + k * n).
