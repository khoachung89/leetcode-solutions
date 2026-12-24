# 1269. Number of Ways to Stay in the Same Place After Some Steps

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A pointer starts at index 0 of an array of length `arrLen`. Each step it moves one cell left, one cell right, or stays, and it may never leave the array. Count the sequences of exactly `steps` moves that end back at index 0, modulo 1,000,000,007.

## Idea

Let `dp[i]` be the number of ways to stand at index `i` after the moves made so far. One more move gives `new[i] = dp[i] + dp[i - 1] + dp[i + 1]` (neighbours outside the array count as 0). After `steps` rounds the answer is `dp[0]`.

`arrLen` can be huge (10^6), but the pointer must walk back to 0: any cell beyond `steps / 2` needs more than half the moves to reach and the rest to return, which is impossible. So only `width = min(arrLen, steps / 2 + 1)` cells matter, and the table is `steps × width`, at most about 500 × 251.

## Steps

1. `width = min(arrLen, steps // 2 + 1)`; `dp = [1, 0, 0, ...]` of that width.
2. Repeat `steps` times: build `new[i] = (dp[i] + dp[i-1] + dp[i+1]) mod p`, skipping neighbours outside `0..width-1`; replace `dp`.
3. Return `dp[0]`.

Each sum is below `3p`, which fits in a 64-bit integer and exactly in a JavaScript double.

## Complexity

- **Time:** O(steps · min(arrLen, steps)).
- **Space:** O(min(arrLen, steps)), two rows.
