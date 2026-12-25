# 3573. Best Time to Buy and Sell Stock V

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given daily prices and a limit `k`, make at most `k` non-overlapping transactions, each either a normal one (buy, later sell) or a short one (sell, later buy back), where no transaction may start on the day another one ends. Return the largest total profit.

## Idea

Extend the classic "at most k transactions" DP with a third position: besides being free or holding a bought share, we may be inside a short sale. For every count `j` of finished transactions keep

- `free[j]`: best profit while holding nothing,
- `long[j]`: best profit with a normal transaction open (after paying the buy price),
- `short[j]`: best profit with a short transaction open (after receiving the sell price).

Closing a long adds the price, closing a short subtracts it, and both move to `free[j + 1]`. Computing each day's new values only from the previous day's values ensures a transaction cannot be closed and another opened on the same day.

## Steps

1. `free[0] = 0`, everything else minus infinity.
2. For each price `p`, compute `nfree[j] = max(free[j], long[j-1] + p, short[j-1] - p)` from the old arrays.
3. Open from the old `free`: `long[j] = max(long[j], free[j] - p)`, `short[j] = max(short[j], free[j] + p)` for `j < k`.
4. Replace `free` with `nfree`.
5. Return the maximum of `free`.

## Complexity

- **Time:** O(n · k).
- **Space:** O(k).
