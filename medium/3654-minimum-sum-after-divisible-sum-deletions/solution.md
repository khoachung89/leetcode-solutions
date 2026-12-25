# 3654. Minimum Sum After Divisible Sum Deletions

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may repeatedly delete a contiguous block whose sum is divisible by `k` (the rest closes up after each deletion). Return the smallest total the array can be left with.

## Idea

Whatever sequence of deletions you make, the deleted elements form disjoint blocks of the original array, each with a sum divisible by `k` (nested deletions merge into one block whose sum is still divisible). Conversely any such block can be deleted in one go. So we choose disjoint original blocks with sum ≡ 0 (mod k) and minimise what is left.

A block `(j, i]` has sum divisible by `k` exactly when the prefix sums at `j` and `i` have the same remainder. Let `dp[i]` be the smallest remaining sum of the first `i` elements:
`dp[i] = min(dp[i-1] + nums[i-1], min over earlier j with pre[j] ≡ pre[i] of dp[j])`.
Keeping, for each remainder, the smallest `dp` seen so far makes each step O(1).

## Steps

1. `best = {0: 0}` (the empty prefix), `dp = 0`, `pre = 0`.
2. For each `x`: `pre = (pre + x) % k`; `dp += x`; if `best[pre]` exists, `dp = min(dp, best[pre])`; then `best[pre] = min(best[pre], dp)`.
3. Return `dp`.

## Complexity

- **Time:** O(n).
- **Space:** O(min(n, k)) for the remainder table.
