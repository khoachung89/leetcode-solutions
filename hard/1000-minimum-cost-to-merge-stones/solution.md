# 1000. Minimum Cost to Merge Stones

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-merge-stones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Piles of stones stand in a row. One move merges exactly `k` adjacent piles into one pile and costs the total number of stones in them. Find the least total cost to end with a single pile, or -1 if that cannot happen.

## Idea

**Feasibility.** Each move turns `k` piles into one, so the pile count drops by `k - 1`. Going from `n` to 1 needs `(n - 1) % (k - 1) == 0`; otherwise the answer is -1.

**Interval DP.** Every final pile comes from a contiguous range, so think in ranges. Let `dp[i][j]` be the least cost to squeeze `stones[i..j]` down as far as possible. For a range of length `L` that is `(L - 1) % (k - 1) + 1` piles: as many merges as fit, never fewer piles than that.

To compute `dp[i][j]`, look at the first resulting pile: it comes from a prefix `stones[i..mid]` that collapses to exactly one pile, which needs `(mid - i) % (k - 1) == 0`, so `mid` steps from `i` by `k - 1`. The rest `stones[mid+1..j]` is squeezed independently: `dp[i][mid] + dp[mid+1][j]`.

If the whole range can become one pile (`(L - 1) % (k - 1) == 0`), the last move merges `k` piles that together hold every stone of the range, so add the range sum (from prefix sums). That cost is the same whatever split was chosen, which is why it is added after taking the minimum.

## Steps

1. Return -1 if `(n - 1) % (k - 1) != 0`.
2. Build prefix sums.
3. For lengths `k..n` and every start `i` (end `j`): `dp[i][j] = min over mid = i, i+k-1, ... < j of dp[i][mid] + dp[mid+1][j]`.
4. If `(j - i) % (k - 1) == 0`, add the sum of `stones[i..j]`.
5. Return `dp[0][n-1]`. Ranges shorter than `k` cost 0 (no merge is possible in them).

## Complexity

- **Time:** O(n³ / k): O(n²) ranges, O(n / k) split points each.
- **Space:** O(n²).
