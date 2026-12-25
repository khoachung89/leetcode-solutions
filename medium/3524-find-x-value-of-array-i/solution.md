# 3524. Find X Value of Array I

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-x-value-of-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Trimming a prefix and a suffix of the array (leaving something) picks out one non-empty subarray. For every remainder `x` in `0..k-1`, count the subarrays whose product leaves remainder `x` when divided by `k` (`k` is at most 5).

## Idea

There are O(n^2) subarrays, too many for n up to 10^5, but we only care about each product modulo `k`, and there are at most 5 remainders. Group the subarrays that end at index `i` by remainder: `ending[r]` is how many of them have product `≡ r`. Extending all of them by the next element `x` maps remainder `r` to `r·x mod k`, and the new single-element subarray `[x]` adds one to remainder `x mod k`. Summing `ending` over every end index gives the answer.

## Steps

1. Start with `ending` and `result` all zero, both of size `k`.
2. For each element, reduce it to `x = value mod k`, build `nxt` with `nxt[x] = 1` and `nxt[r·x mod k] += ending[r]` for every `r`.
3. Replace `ending` by `nxt` and add it into `result`.
4. Return `result`.

Counts reach about n^2 / 2 = 5·10^9, so C# uses `long`.

## Complexity

- **Time:** O(n·k).
- **Space:** O(k).
