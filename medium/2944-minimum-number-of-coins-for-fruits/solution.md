# 2944. Minimum Number of Coins for Fruits

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-coins-for-fruits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Fruits are sold in a row, fruit `i` (1-based) costing `prices[i]`. Paying for fruit `i` also gives the next `i` fruits for free, and a free fruit may still be bought to get its own reward. Return the fewest coins needed to end up with every fruit.

## Idea

The first fruit has to be paid for. After paying for fruit `i`, fruits `i+1..2i` are covered, so the next fruit we pay for, `j`, can be anywhere in `i+1..2i+1` (any later and fruit `2i+1` would be missed). If `2i >= n` everything is already covered.

So define `dp[i]` = fewest coins to own fruits `i..n` when fruit `i` is paid for:

`dp[i] = prices[i] + min(dp[j] for j in i+1 .. min(2i+1, n+1))`, with `dp[n+1] = 0`.

Filling `dp` from right to left gives O(n^2) directly. The window of candidates `[i+1, 2i+1]` slides left as `i` decreases (both ends move left), so a monotonic deque keeps its minimum in amortised O(1): push `i+1` after removing larger-or-equal values from the tail, and drop indexes beyond `2i+1` from the head.

## Steps

1. `dp[n+1] = 0`; empty deque.
2. For `i = n .. 1`: push `i+1` (popping tail entries with `dp >= dp[i+1]`), drop head entries `> 2i+1`, set `dp[i] = prices[i] + dp[head]`.
3. Return `dp[1]`.

## Complexity

- **Time:** O(n); every index enters and leaves the deque once.
- **Space:** O(n).
