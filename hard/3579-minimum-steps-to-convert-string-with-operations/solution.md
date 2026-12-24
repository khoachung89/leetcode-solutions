# 3579. Minimum Steps to Convert String with Operations

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-steps-to-convert-string-with-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut `word1` into contiguous pieces. Inside a piece you may replace characters, swap two characters, and reverse the whole piece once, each operation costing 1 and each position taking part in at most one operation of each kind. Find the fewest operations that turn `word1` into `word2`.

## Idea

Pieces are independent, so this is a partition DP: `dp[i] = min over j of dp[j] + cost(j, i)`. With n ≤ 100 we can afford O(n) work per piece.

For one piece compared with its target (either as is, or reversed for one extra operation), only the mismatched positions matter. A mismatch "has `x`, needs `y`" costs one replace. Two mismatches that are mirror images, `(x, y)` and `(y, x)`, can be fixed together by a single swap, saving one operation. Pairing mirror mismatches greedily (count each ordered pair and match it with its reverse) gives the maximum number of swaps, so

`cost = mismatches - swaps`, and the piece costs `min(cost(piece), 1 + cost(reversed piece))`.

## Steps

1. `dp[0] = 0`.
2. For every end `i` and start `j < i`, take `a = word1[j..i-1]`, `b = word2[j..i-1]`.
3. Compute `fix(a, b)`: walk the positions, count mismatches; when the reverse pair of the current mismatch is waiting in the counter, use it up and count a swap.
4. `dp[i] = min(dp[i], dp[j] + min(fix(a, b), 1 + fix(reverse(a), b)))`.
5. Return `dp[n]`.

## Complexity

- **Time:** O(n³): O(n²) pieces, O(n) each.
- **Space:** O(n) (plus O(26²) for the counter).
