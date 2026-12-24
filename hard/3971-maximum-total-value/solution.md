# 3971. Maximum Total Value

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each index pays `value[i]` the first time it is picked, then `decay[i]` less on each further pick. With at most `m` picks in total, maximise the sum collected (returned modulo 10^9 + 7).

## Idea

For one index the gains form a decreasing arithmetic sequence `v, v - d, v - 2d, ...`. Taking the `t`-th pick of an index never requires anything but its earlier picks, which are larger, so the best plan is simply: list every gain of every index and take the `m` largest positive ones.

There can be 10^14 gains, so we never list them. Instead ask "how many gains are at least `T`?": for index `i` it is `(v - T) / d + 1` when `v ≥ T`, else 0. That count only shrinks as `T` grows, so binary search finds the largest `T` with at least `m` gains `≥ T`.

- If even `T = 1` gives at most `m` gains, take every positive gain.
- Otherwise take all gains `≥ T + 1` (fewer than `m` of them) and fill the remaining picks with gains equal to `T`.

The gains of one index above a threshold are an arithmetic series: `cnt · v - d · cnt · (cnt - 1) / 2`. The real total stays below 10^18, so 64-bit integers suffice in C#; JavaScript uses BigInt for the sums.

## Steps

1. `count(T) = Σ max(0, (v_i - T) / d_i + 1)` (stop once it exceeds `m`).
2. If `count(1) ≤ m`, return the sum of all positive gains mod 10^9 + 7.
3. Binary search `T` in `[1, max(value)]` for the largest `T` with `count(T) ≥ m`.
4. Let `(s, c)` be the sum and count of gains `≥ T + 1`. Return `(s + (m - c) · T) mod 10^9 + 7`.

## Complexity

- **Time:** O(n log V), with V = max(value) ≤ 10^9.
- **Space:** O(1) beyond the input.
