# 3332. Maximum Points Tourist Can Earn

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-tourist-can-earn/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tourist spends `k` days among `n` cities, starting in any city. Each day they either stay (earning that day's stay score of the city) or move to another city (earning the travel score of that move). Maximise the total.

## Idea

Only the current city matters for the future, so let `best[c]` be the most points earned so far ending in city `c`. One day moves `best` forward: staying keeps the city and adds the stay score; travelling from `src` to `dst` adds `travelScore[src][dst]`. Starting anywhere means every city starts at 0.

## Steps

1. `best = [0] * n`.
2. For each day, `next[c] = best[c] + stayScore[day][c]`, then improve `next[dst]` with `best[src] + travelScore[src][dst]` for all pairs.
3. After `k` days return `max(best)`.

## Complexity

- **Time:** O(k * n^2).
- **Space:** O(n).
