# 1751. Maximum Number of Events That Can Be Attended II

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each event has a start day, an end day (both inclusive) and a value. Pick at most `k` events, no two of which share a day, so that the total value is as large as possible.

## Idea
After sorting events by start day, every choice is "skip this event" or "take it and jump to the first event that starts after it ends". That jump target is found by binary search on the start days. The state is (position in the sorted list, events still allowed), which gives a classic knapsack-like DP over `n * k` states.

## Steps
1. Sort events by start day and precompute `nxt[i]`, the first index whose start is strictly greater than event `i`'s end (binary search).
2. Let `dp_j[i]` be the best value using at most `j` events among events `i..n-1`; `dp_0` is all zeros.
3. For `j = 1..k`, fill from right to left: `dp_j[i] = max(dp_j[i+1], value_i + dp_{j-1}[nxt[i]])`.
4. Keep only the previous row; the answer is `dp_k[0]`.

## Complexity
- **Time:** O(n log n + n * k) for sorting, the binary searches and the DP (n * k is bounded by 10^6).
- **Space:** O(n) with two rolling rows.
