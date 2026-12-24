# 3538. Merge Operations for Minimum Travel Time

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/merge-operations-for-minimum-travel-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A road has `n` signs at increasing positions, from 0 to `l`. Sign `i` sets the time per kilometre, `time[i]`, for the stretch up to the next sign. A merge removes an inner sign and adds its time to the sign right after it. After exactly `k` merges, return the smallest total travel time from the start to the end of the road.

## Idea

Look at the final result instead of the order of merges. The kept signs form a subsequence that includes the first and the last sign, and exactly `k` inner signs are gone. A kept sign `j` ends up with its own time plus the times of the removed signs directly before it, that is `time[p+1] + ... + time[j]` where `p` is the previous kept sign (for the first sign, just `time[0]`). The order of merges does not change this.

So the cost of the stretch from kept sign `j` to the next kept sign `q` is `(position[q] - position[j]) * (pre[j+1] - pre[p+1])`, which depends on three kept signs in a row: `p`, `j`, `q`. A DP whose state remembers the last two kept signs can add stretches one by one:

- `dp[j][p][c]` = smallest cost of the road up to `position[j]` when `j` is the last kept sign, `p` the one before it, and `c` signs were removed so far.
- From that state choose the next kept sign `q > j`; the signs between them are removed, so `c` grows by `q - j - 1` (it must stay at most `k`).

The answer is the minimum of `dp[n-1][p][k]` over all `p`.

## Steps

1. Build prefix sums `pre` of `time`.
2. Start with `dp[0][none][0] = 0` (store "none" as index `n`, whose range of absorbed times starts at 0).
3. For each `j` from 0 to `n - 2`, each valid `p`, each `c` with a finite value, and each `q` from `j + 1` while `c + q - j - 1 <= k`: relax `dp[q][j][c + q - j - 1]` with `dp[j][p][c] + (position[q] - position[j]) * (pre[j+1] - pre[p+1])`.
4. Return the minimum over `p` of `dp[n-1][p][k]`.

## Complexity

- **Time:** O(n^2 * k^2): `n^2` pairs `(j, p)`, `k + 1` counts and at most `k + 1` choices of `q`. With `n <= 50` and `k <= 10` that is tiny.
- **Space:** O(n^2 * k) for the table.
