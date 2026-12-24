# 943. Find the Shortest Superstring

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming, Bit Manipulation, Bitmask, Hamiltonian Path · [Problem on LeetCode](https://leetcode.com/problems/find-the-shortest-superstring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given up to 12 distinct lowercase words, build a shortest string that contains each of them as a substring. If several have the minimal length, any of them is accepted.

## Idea

Once words that sit inside other words are removed, some shortest superstring writes the words one after another in some order, each one overlapping the previous as much as possible. So the task is to choose the **order**. Saving `ov[a][b]` letters (longest suffix of `a` that is a prefix of `b`) when `b` follows `a`, we want the order with the largest total saving: a maximum-weight Hamiltonian path, the travelling salesman problem in disguise.

With 12 words, all subsets fit in a bitmask (4096 of them), which gives the classic Held-Karp DP: `dp[mask][i]` is the best saving over an order of exactly the words in `mask` that ends with word `i`. To extend it, append a word `j` not in `mask`: `dp[mask | 1<<j][j] = max(dp[mask][i] + ov[i][j])`. Record which `i` gave the best value, then walk those parents back from the best end word to recover the order and glue the words, skipping each overlap.

## Steps

1. Remove words contained in other words.
2. Precompute `ov[a][b]` for every ordered pair.
3. `dp[1<<i][i] = 0`; fill the table in increasing mask order, storing parents.
4. Choose the end word with the largest `dp[full][i]`, walk the parents back, reverse the order.
5. Start with the first word and append each next word minus its overlap with the previous one.

## Complexity

- **Time:** O(2^n · n^2 + n^2 · L^2), the DP plus overlap computation (L = word length).
- **Space:** O(2^n · n) for the DP and parent tables.
