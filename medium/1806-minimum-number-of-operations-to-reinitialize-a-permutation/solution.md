# 1806. Minimum Number of Operations to Reinitialize a Permutation

**Difficulty:** Medium · **Tags:** Array, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start from the identity arrangement of `0..n-1` (`n` even) and repeatedly apply a fixed shuffle that takes even positions from the front half and odd positions from the back half. Return how many shuffles it takes to get the identity back.

## Idea

The shuffle is a fixed permutation of positions, so the answer is the least common multiple of its cycle lengths. Look at where a value moves: a value at position `p` in the front half goes to `2p`, one in the back half goes to `2(p - n/2) + 1`. For `p < n - 1` this is just `p -> 2p mod (n - 1)`, and positions 0 and `n - 1` never move. After `k` shuffles the value from position `p` sits at `p * 2^k mod (n - 1)`, so everything is home exactly when `2^k ≡ 1 (mod n - 1)`, which is also exactly when position 1 is home. So follow position 1 until it returns.

## Steps

1. Let `half = n / 2`, `pos = 1`, `steps = 0`.
2. Repeat: `pos = 2 * pos` if `pos < half`, else `2 * (pos - half) + 1`; increment `steps`.
3. Stop when `pos == 1` and return `steps`.

## Complexity

- **Time:** O(n) at most, since a cycle has at most `n` positions.
- **Space:** O(1).
