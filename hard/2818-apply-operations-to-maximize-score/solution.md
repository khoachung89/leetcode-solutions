# 2818. Apply Operations to Maximize Score

**Difficulty:** Hard · **Tags:** Array, Math, Stack, Greedy, Sorting, Monotonic Stack, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-maximize-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each value has a prime score: how many distinct primes divide it. Starting from a score of 1, up to `k` times pick a subarray not picked before and multiply the score by its element with the highest prime score (the leftmost one on ties). Return the largest final score modulo 1e9+7.

## Idea

Every multiplier is at least 1, so we want to use as many large values as possible. Count, for each index `i`, how many subarrays would select it: it wins on `[l, r]` when everything to its left inside has a strictly smaller prime score and everything to its right has a score no larger. With a monotonic stack find `left[i]`, the nearest index to the left with score `>= s[i]`, and `right[i]`, the nearest to the right with score `> s[i]`; then `(i - left[i]) * (right[i] - i)` subarrays pick `i`. Greedily go through indices from the largest value down, use `min(k, count)` of their subarrays, and multiply in `nums[i]^take` with fast modular power. Prime scores for all values come from a sieve.

## Steps

1. Sieve up to `max(nums)`: for each prime `p`, add 1 to every multiple.
2. One monotonic-stack pass gives `left` (previous score `>=`) and `right` (next score `>`).
3. Sort indices by value, descending.
4. For each index while `k > 0`: `take = min(k, (i - left[i]) * (right[i] - i))`, multiply the answer by `nums[i]^take mod p`, `k -= take`.

## Complexity

- **Time:** O(M log log M + n log n + n log k), where M is the largest value.
- **Space:** O(M + n).
