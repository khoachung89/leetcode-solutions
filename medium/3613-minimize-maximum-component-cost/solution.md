# 3613. Minimize Maximum Component Cost

**Difficulty:** Medium · **Tags:** Binary Search, Union-Find, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimize-maximum-component-cost/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a connected weighted undirected graph you may delete any edges, as long as at most `k` connected components remain. A component's cost is its heaviest edge (0 if it has none). Make the largest component cost as small as possible and return it.

## Idea

Ask the threshold question: "can every kept edge weigh at most `W`?" Keeping all edges of weight `<= W` gives the fewest components among such choices, so `W` works exactly when the graph made of the edges `<= W` has at most `k` components. The answer is the smallest such `W`.

Kruskal's algorithm finds it without a separate binary search: add edges in increasing weight, and every edge that joins two components lowers the count by one. The weight of the edge that brings the count down to `k` is the answer (edges that close a cycle change nothing and are skipped). If `n <= k` already, nothing needs to be kept and the answer is 0. This is the same idea as splitting a minimum spanning tree into `k` parts by dropping its `k - 1` heaviest edges.

## Steps

1. If `n <= k`, return 0.
2. Sort edges by weight; union them one by one, counting components.
3. Return the weight of the edge after which the count is at most `k`.

## Complexity

- **Time:** O(E log E).
- **Space:** O(n + E).
