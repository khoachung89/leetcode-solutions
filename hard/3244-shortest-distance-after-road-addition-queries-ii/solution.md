# 3244. Shortest Distance After Road Addition Queries II

**Difficulty:** Hard · **Tags:** Array, Greedy, Graph Theory, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same setting as the previous problem, but with up to 10^5 cities and queries, and a guarantee that no two added roads cross (`a < c < b < d` never happens).

## Idea

Because roads never cross, a new road `u -> v` either sits inside a road that is already used (then it changes nothing) or it jumps over a stretch of the current shortest path. Keep that path as a chain `nxt[i]`: the next city after `i`. A useful road deletes every city strictly between `u` and `v` from the chain, and the answer is the number of chain edges. Each city is deleted at most once, so all queries together cost O(n + q).

## Steps

1. Set `nxt[i] = i + 1` and `edges = n - 1`.
2. For query `(u, v)`: skip it if `u` was already deleted (marked 0) or `nxt[u] >= v`.
3. Otherwise walk from `nxt[u]` while the city is below `v`, deleting each one and decreasing `edges`.
4. Set `nxt[u] = v` and record `edges`.

## Complexity

- **Time:** O(n + q), amortised.
- **Space:** O(n).
