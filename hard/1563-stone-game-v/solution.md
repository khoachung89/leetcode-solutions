# 1563. Stone Game V

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/stone-game-v/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of stones with positive values is cut by Alice into two non-empty parts. Bob throws away the part with the larger sum and Alice scores the sum of the part that stays (on a tie, Alice chooses which part stays). The game repeats on the remaining part until one stone is left. Find Alice's best total score.

## Idea

Only Alice makes real choices, so this is an optimisation over intervals: `dp[i][j]` is the best score on stones `i..j`. Cutting after `k` with left sum `L` and right sum `R` gives `L + dp[i][k]` if `L < R`, `R + dp[k+1][j]` if `L > R`, and the better of the two on a tie. Trying every `k` is O(n^3), which is fine in C# for n = 500 but slow in Python; we can do better.

Because values are positive, the left sum grows with `k`. So there is a balance point `mid`: the last `k` with `2 * L <= total(i, j)`. Every cut at or before `mid` keeps the left part, and every cut after it keeps the right part. The best of the first group is a prefix maximum `bestLeft[i][mid] = max over k <= mid of total(i, k) + dp[i][k]`, and the best of the second group is a suffix maximum `bestRight[mid+2][j]` (the kept right part starts at `k + 1`). On an exact tie at `mid`, the right part starting at `mid + 1` is also allowed. Both maxima can be extended in O(1) as soon as a new `dp` value is known.

Processing `i` from right to left and `j` from left to right, `dp[i][k]` for `k < j` and `dp[k][j]` for `k > i` are ready when needed, and for a fixed `i` the balance point only moves right as `j` grows, so it moves O(n) times per row.

## Steps

1. Build prefix sums; set `bestLeft[i][i] = bestRight[i][i] = stoneValue[i]` and `dp[i][i] = 0`.
2. For `i` from `n - 1` down to 0, start `mid = i - 1`; for `j` from `i + 1` to `n - 1`:
   1. Advance `mid` while the next cut still has `2 * L <= total(i, j)` (and stays below `j`).
   2. `dp[i][j]` is the maximum of `bestLeft[i][mid]` (if `mid >= i`), `bestRight[mid+1][j]` (if the cut at `mid` is an exact tie) and `bestRight[mid+2][j]` (if `mid + 2 <= j`).
   3. Update `bestLeft[i][j] = max(bestLeft[i][j-1], total(i, j) + dp[i][j])` and `bestRight[i][j] = max(bestRight[i+1][j], total(i, j) + dp[i][j])`.
3. Return `dp[0][n-1]`.

## Complexity

- **Time:** O(n^2): O(1) work per interval plus O(n) pointer moves per row.
- **Space:** O(n^2) for the three tables.
