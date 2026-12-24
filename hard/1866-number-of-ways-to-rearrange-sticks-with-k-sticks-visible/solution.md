# 1866. Number of Ways to Rearrange Sticks With K Sticks Visible

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Sticks of lengths `1..n` are lined up in some order. Looking from the left, a stick can be seen only if it is taller than every stick in front of it. Count the orders (modulo 10^9 + 7) in which exactly `k` sticks are visible.

## Idea

Think about where the **shortest** stick goes. It blocks nothing, because every other stick is taller, so removing it leaves the visibility of the rest unchanged.

- If it stands at the very front, it is visible: the other `n - 1` sticks must show `k - 1` visible ones.
- If it stands anywhere else (right behind one of the other `n - 1` sticks, so `n - 1` choices), it is hidden: the others must show `k` visible ones.

So `f(n, k) = f(n - 1, k - 1) + (n - 1) * f(n - 1, k)` with `f(0, 0) = 1`. These are the unsigned Stirling numbers of the first kind. Building it up stick by stick needs only a one-dimensional table, filled right to left.

## Steps

1. `dp[0] = 1`, other entries 0 (zero sticks, zero visible).
2. For `i = 1..n`, for `j = min(i, k)` down to 1: `dp[j] = dp[j - 1] + (i - 1) * dp[j]` modulo 10^9 + 7. Then set `dp[0] = 0` (at least one stick is always visible).
3. Return `dp[k]`.

## Complexity

- **Time:** O(n * k).
- **Space:** O(k).
