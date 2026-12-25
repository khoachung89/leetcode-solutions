# 3814. Maximum Capacity Within Budget

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-capacity-within-budget/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Buy at most two different machines whose total cost is strictly below a budget, maximizing their total capacity (0 if nothing is affordable).

## Idea

Checking all pairs is O(n²). Sort the machines by cost instead. When we look at machine `i` as the more expensive one of a pair, its partner must be an earlier machine (cost at most `cost[i]`) with cost `< budget - cost[i]`. In sorted order those partners form a prefix of the earlier machines, which a binary search finds, and the best partner in a prefix is a running prefix maximum of capacity. Every pair is seen exactly once, from its later machine, so the two machines are always different.

A single machine is also allowed, and the scan can stop at the first machine whose cost alone reaches the budget.

## Steps

1. Sort the machines by cost.
2. For each machine `i` in that order (stop when `cost >= budget`):
   - update the answer with its capacity alone;
   - binary search the number `j` of machines among `0..i-1` with cost `< budget - cost[i]`;
   - if `j > 0`, update the answer with `capacity[i] + prefixBest[j - 1]`;
   - append `max(prefixBest[i - 1], capacity[i])` to `prefixBest`.
3. Return the answer.

## Complexity

- **Time:** O(n log n) for sorting and the binary searches.
- **Space:** O(n).
