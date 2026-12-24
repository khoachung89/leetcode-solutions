# 3915. Maximum Sum of Alternating Subsequence With Distance at Least K

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Choose indices whose consecutive gaps are at least `k`, so that the chosen values go strictly up, down, up, ... or strictly down, up, down, ... (one element alone is fine). Maximise the sum of the chosen values.

## Idea
Classic "zigzag" DP with two states per index:
- `up[i]`: the best sum of a valid subsequence ending at `i` whose last step rises into `nums[i]` (or that is `nums[i]` alone);
- `down[i]`: the same with a falling last step (or alone).

A rising step into `i` must follow a falling step (or a lone start) at some `j <= i - k` with `nums[j] < nums[i]`:
`up[i] = nums[i] + max(0, max{down[j] : j <= i - k, nums[j] < nums[i]})`, and symmetrically
`down[i] = nums[i] + max(0, max{up[j] : j <= i - k, nums[j] > nums[i]})`.

Done naively that is O(n^2). Two observations make it fast:
- **the distance rule** becomes a sliding admission: when we reach `i`, index `i - k` becomes allowed and stays allowed forever, so we insert it into a structure just before computing `i`;
- **the value rule** is a range maximum over values: "best `down` among values below `v`" is a prefix maximum, "best `up` among values above `v`" is a prefix maximum over reversed values. Values only ever increase in these slots, so a Fenwick tree for prefix maximum (values up to 10^5) answers both in O(log V).

The sum can exceed 2^31, so use 64-bit integers.

## Steps
1. Two Fenwick trees over values `1..max`: `lowTree` (stores `down`) and `highTree` (stores `up` at the mirrored index `max + 1 - value`).
2. For `i = 0..n-1`: if `j = i - k >= 0`, insert `down[j]` at `nums[j]` and `up[j]` at `max + 1 - nums[j]`.
3. `up[i] = nums[i] + prefixMax(lowTree, nums[i] - 1)`, `down[i] = nums[i] + prefixMax(highTree, max - nums[i])` (empty prefix gives 0).
4. Answer: the largest `up[i]` or `down[i]`.

## Complexity
- **Time:** O(n log V) with `V = max(nums)`.
- **Space:** O(n + V).
