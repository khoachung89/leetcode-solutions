# 3928. Minimum Cost to Buy Apples II

**Difficulty:** Hard · **Tags:** Array, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Shops are joined by two-way roads. From each shop you can buy apples there, or travel without apples to another shop (paying each road's base cost), buy there, and come back carrying apples (paying base cost times the road's tax on each road). The two trips may use different routes. Report, for every shop, the cheapest way to end up home with apples.

## Idea
The outgoing and returning trips use different edge weights, so the answer for shop `s` is `min over j of (empty distance s -> j) + price[j] + (loaded distance j -> s)`, two different metrics, and no single multi-source Dijkstra handles all shops at once.

Model the trip as one path in a two-layer graph:
- state `(v, empty)` and `(v, loaded)`;
- empty layer edges cost `cost`, loaded layer edges cost `cost * tax`;
- buying at `v` is an edge `(v, empty) -> (v, loaded)` of weight `price[v]`.

The answer for `s` is the shortest path from `(s, empty)` to `(s, loaded)`. With `n <= 1000` and at most 2000 roads, one Dijkstra per shop is affordable. Two prunings keep it light: the answer is never above `price[s]` (buy at home), so any state at that cost or more is dropped, and the search stops as soon as `(s, loaded)` is popped. Intermediate costs (`cost * tax` up to `10^11`) need 64-bit integers, while the final answers fit in 32 bits because they never exceed a price.

## Steps
1. Build the adjacency list with both weights per road.
2. For each shop `s`: run Dijkstra on the layered states from `(s, empty)` with the bound `limit = price[s]`.
3. When `(s, loaded)` is popped, its distance is the answer; otherwise the answer stays `price[s]`.

## Complexity
- **Time:** O(n · (n + m) log n) in the worst case.
- **Space:** O(n + m).
