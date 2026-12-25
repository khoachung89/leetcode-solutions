# 3877. Minimum Removals to Achieve Target XOR

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Delete as few elements as possible so that the XOR of what remains equals `target` (an empty array has XOR 0). Return that number, or `-1` if no choice works. There are at most 40 elements, each below 10^4.

## Idea
Removing the fewest means keeping the most. Trying all `2^40` subsets is far too slow, but the XOR of any subset is small: every value is below `2^14 = 16384`, and XOR never sets a bit that no operand has. So use a knapsack-style DP whose state is the XOR value:

`keep[x]` = the largest number of elements, among those processed so far, that can be kept with XOR exactly `x` (`-1` if impossible).

Each element is either removed (state unchanged) or kept (`x` becomes `x ^ v`, one more kept). The answer is `n - keep[target]`.

## Steps
1. `keep = [-1] * 16384`, `keep[0] = 0`.
2. For each `v`: copy `keep` into `next`; for each reachable `x`, set `next[x ^ v] = max(next[x ^ v], keep[x] + 1)`; then `keep = next`.
3. Return `-1` if `keep[target] < 0`, otherwise `n - keep[target]`.

## Complexity
- **Time:** O(n * 2^14), about 650,000 steps.
- **Space:** O(2^14).
