# 3924. Minimum Threshold Path With Limited Heavy Edges

**Difficulty:** Hard · **Tags:** Binary Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In an undirected weighted graph, a threshold splits the edges into light ones (weight at most the threshold) and heavy ones. Find the smallest threshold for which some path from `source` to `target` uses at most `k` heavy edges, or `-1` if the target cannot be reached at all.

## Idea
Raising the threshold only turns heavy edges into light ones, so feasibility is monotone and we can binary search the threshold. The feasibility only changes at edge weights, so the answer is `0` or one of the weights: search over the sorted distinct values `{0} ∪ weights`.

For a fixed threshold, the fewest heavy edges on any path is a shortest path where light edges cost 0 and heavy edges cost 1: a 0-1 BFS with a deque does it in linear time.

If `source == target`, no edge is needed and the answer is 0. If even the largest weight (every edge light) gives no path, the target is unreachable: `-1`.

## Steps
1. Handle `source == target` and build the adjacency list.
2. `heavyNeeded(t)`: 0-1 BFS from `source` with edge cost `w > t ? 1 : 0`; return the distance to `target`.
3. Sort the candidates `{0} ∪ weights`; if `heavyNeeded(max) > k` return `-1`.
4. Binary search for the first candidate with `heavyNeeded <= k`.

## Complexity
- **Time:** O((n + m) log m).
- **Space:** O(n + m).
