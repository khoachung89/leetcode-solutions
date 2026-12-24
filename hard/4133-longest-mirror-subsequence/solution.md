# 4133. Longest Mirror Subsequence

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-mirror-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the longest subsequence whose first half and second half have the same sum. For an odd length the middle element belongs to neither half, so any single element qualifies.

## Idea
A mirror subsequence of length `2m` (or `2m + 1`) is two groups of `m` picks: the first group lies entirely before the second (and before the middle element, if any). So fix the place where the array is cut:

- even length: first half from `nums[0..b)`, second half from `nums[b..n)`;
- odd length: middle element at `c`, halves from `nums[0..c)` and `nums(c..n)`.

For a fixed cut the two halves are independent; we only need to know which `(count, sum)` pairs each side can produce. With `n <= 50` and `|nums[i]| <= 20`, counts go up to 25 and sums stay in `[-500, 500]`, so a reachability table is small:

`pre[i][m][s]` = "some `m` of the first `i` values sum to `s`" (a 0/1 knapsack over count and sum), and the same table built on the reversed array gives the suffixes. For each cut, the best `m` is the largest one for which some sum `s` is reachable on both sides.

## Steps
1. Let `half = n / 2` and offset sums by `20 * half`.
2. Build `pre` over `nums`: layer `i + 1` copies layer `i`, then adds `nums[i]` to every entry with count `m - 1` to mark count `m`.
3. Build `rev` the same way over the reversed array, so `rev[j]` describes picks from the last `j` values.
4. For every even cut `b` and every middle `c`, find the largest `m` with a common reachable sum; the candidate lengths are `2m` and `2m + 1`.
5. Return the maximum (at least 1).

## Complexity
- **Time:** O(n * half * S) with S = 40 * half + 1 sum values, about 1.3 million steps for n = 50.
- **Space:** O(n * half * S).
