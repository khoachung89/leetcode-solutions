# 1847. Closest Room

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/closest-room/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each room has a distinct id and a size. Each query gives a preferred id and a minimum size; answer with the id of a room that is big enough and whose id is closest to the preferred one (the smaller id on a tie), or -1 when no room is big enough.

## Idea

Answer the queries offline, from the largest minimum size down. As the minimum shrinks, rooms only ever become eligible, never drop out, so we can add rooms to a growing set as we go. The question for each query is then "which id in the set is nearest to `preferred`", which needs the set's predecessor and successor of `preferred`.

A balanced tree would do; to use the same structure in every language we keep a Fenwick tree over the sorted list of all room ids. Marking a room adds 1 at its rank. The number `c` of open rooms with id `<= preferred` is a prefix sum; the `c`-th and `(c+1)`-th open rooms (found by binary lifting on the Fenwick tree) are the neighbours below and above.

## Steps

1. Sort all room ids; map each id to its rank. Build an empty Fenwick tree.
2. Sort rooms by size descending and query indices by minimum size descending.
3. For each query, open every room whose size is at least the query's minimum.
4. Let `c` = number of open ids `<= preferred` (binary search for the rank, then a prefix sum).
5. If `c > 0`, the candidate below is the `c`-th open id; if `c` is less than the number open, the candidate above is the `(c+1)`-th. Take the closer one, the lower one on ties.

## Complexity

- **Time:** O((n + k) log n + k log k) for n rooms and k queries.
- **Space:** O(n + k).
