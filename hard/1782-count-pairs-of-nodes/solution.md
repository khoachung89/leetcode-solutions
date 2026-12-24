# 1782. Count Pairs Of Nodes

**Difficulty:** Hard · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Graph Theory, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-of-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected multigraph (parallel edges allowed) has nodes 1..n. For a pair of nodes `a < b`, count the edges touching `a` or `b`. For each query value, report how many pairs have that count strictly greater than the query.

## Idea

For a pair `(a, b)` the count is `deg[a] + deg[b] - shared(a, b)`, where `shared` is the number of edges between the two (they are counted in both degrees). Checking all pairs is O(n²) per query, too slow for n = 2·10^4.

Split the work:

1. **Ignore `shared` first.** Count pairs with `deg[a] + deg[b] > q` using two pointers on the sorted degrees: if the smallest plus the largest exceeds `q`, then the largest pairs with every element between them; otherwise the smallest is useless and moves on.
2. **Correct the overcount.** Only pairs joined by at least one edge have `shared > 0`, and there are at most `|E|` of them. Such a pair was counted in step 1 but should not be when `deg[a] + deg[b] > q` and `deg[a] + deg[b] - shared <= q`; subtract those.

## Steps

1. Compute degrees and, for each unordered connected pair, its number of parallel edges (a hash map).
2. Sort the degrees.
3. For each query: two-pointer count of degree-sum pairs above `q`; then for every connected pair, subtract one if removing its shared edges drops it to `<= q`.
4. Return the answers.

## Complexity

- **Time:** O(n log n + Q · (n + E)), Q queries, E edges.
- **Space:** O(n + E).
