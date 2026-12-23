# 446. Arithmetic Slices II - Subsequence

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/arithmetic-slices-ii-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subsequences (not necessarily contiguous, picked by index) of at least three elements in which every two neighbours differ by the same amount.

## Idea

An arithmetic subsequence is fixed by its last element and its common difference, so we count by those two keys. Length 3 is awkward to track directly; it is easier to count **weak** sequences of length at least 2 (any pair already is one) and notice that extending a weak sequence by one more element always gives a real one (length >= 3).

Let `dp[i][d]` be the number of weak sequences that end at index `i` with difference `d`. For each pair `j < i` with `d = nums[i] - nums[j]`:

- every weak sequence ending at `j` with difference `d` can be extended by `nums[i]`; each such extension is a valid answer, so add `dp[j][d]` to the total;
- the sequences ending at `i` gain those `dp[j][d]` extensions plus the brand-new pair `(j, i)`.

Differences are sparse and can be huge, so each `dp[i]` is a hash map. The difference of two 32-bit values can overflow a 32-bit integer, so C# keys it as a `long`.

## Steps

1. Create one empty map per index and `total = 0`.
2. For each `i`, for each `j < i`: `d = nums[i] - nums[j]`, `c = dp[j][d]` (0 if missing).
3. Add `c` to `total` and add `c + 1` to `dp[i][d]`.
4. Return `total`.

## Complexity

- **Time:** O(n²) pairs with O(1) average map work.
- **Space:** O(n²) in the worst case for the maps.
