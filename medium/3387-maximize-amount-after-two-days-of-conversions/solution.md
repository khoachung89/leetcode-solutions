# 3387. Maximize Amount After Two Days of Conversions

**Difficulty:** Medium · **Tags:** Array, String, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We hold one unit of a starting currency. On day 1 we may convert along day 1's rate pairs (each pair works both ways, the reverse at the inverse rate), then on day 2 along day 2's pairs, as often as we like. Return the most of the starting currency we can hold at the end.

## Idea

Each day's rates are consistent (no cycle makes money), so the amount of currency `c` we can get from the start currency does not depend on the route: a DFS from the start currency gives `v1[c]`, the units of `c` per unit of start on day 1. Likewise `v2[c]` on day 2, and converting `c` back to the start currency on day 2 yields `1 / v2[c]` per unit of `c`.

Any plan is "go to some currency `c` on day 1, come back from `c` on day 2". So the answer is the maximum of `v1[c] / v2[c]` over currencies reachable from the start on both days, with doing nothing (value 1) as the floor.

## Steps

1. Build an undirected weighted graph for each day (forward rate and its inverse).
2. DFS from the start currency to fill `v1` and `v2`.
3. Return `max(1, max over common c of v1[c] / v2[c])`.

## Complexity

- **Time:** O(n + m) for the two graphs' sizes.
- **Space:** O(n + m).
