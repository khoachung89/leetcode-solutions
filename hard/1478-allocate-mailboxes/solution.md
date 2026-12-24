# 1478. Allocate Mailboxes

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/allocate-mailboxes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses sit at distinct points on a line. Place a given number of mailboxes anywhere on the line so that the sum, over all houses, of the distance to the closest mailbox is as small as possible, and return that sum.

## Idea

After sorting, each mailbox serves a **contiguous** block of houses (a house never skips over a nearer box). For one block, the best spot is the median, and its cost can be built from the inside out: `cost[i][j] = cost[i+1][j-1] + h[j] - h[i]`, because the outermost pair contributes exactly the gap between them wherever the box sits between them. The problem then becomes splitting the sorted list into `k` blocks with the smallest total block cost, a classic partition DP.

## Steps

1. Sort the houses into `h`.
2. Fill `cost[i][j]` for all `i <= j` by increasing length with the recurrence above (`cost[i][i] = 0`).
3. Let `dp[m][i]` be the best total for the first `i` houses using `m` mailboxes; `dp[0][0] = 0`, everything else starts infinite.
4. For each `m` and `i`, try every start `s` of the last block: `dp[m][i] = min(dp[m-1][s] + cost[s][i-1])`.
5. Return `dp[k][n]`.

## Complexity

- **Time:** O(n² + k·n²), the cost table plus the partition DP.
- **Space:** O(n² + k·n).
