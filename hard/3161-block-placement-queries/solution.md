# 3161. Block Placement Queries

**Difficulty:** Hard · **Tags:** Array, Binary Search, Binary Indexed Tree, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/block-placement-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a number line starting at 0, queries either drop an obstacle at a point `x`, or ask whether a block of length `sz` fits somewhere inside `[0, x]` without any obstacle strictly inside it (touching obstacles is fine). Answer every question in order.

## Idea

With a virtual obstacle at 0, the free stretches inside `[0, x]` are the gaps between consecutive obstacles up to `x`, plus the tail from the last obstacle `p <= x` to `x`. A block fits iff the largest of these is at least `sz`. Store, at each obstacle position, the gap that ends there (`p - previous obstacle`) in a max segment tree; then the answer is `max(maxGap(0..p), x - p) >= sz`.

Inserting obstacles would split gaps and needs an ordered set to find neighbours. Processing the queries **backwards** turns insertions into deletions, which are easy: start with every obstacle present, link them in a doubly linked list, and when undoing an insertion at `p` merge its two gaps (the next obstacle's gap becomes `next - prev`). The "last obstacle at or before `x`" is found with a union-find whose pointers go left: a free point points to `p - 1`, and a deleted obstacle starts pointing left too. Collect answers in reverse and flip them at the end.

## Steps

1. Mark all obstacle positions from type-1 queries, plus 0. Build `prev` / `next` links in increasing order.
2. Build a max segment tree with value `p - prev[p]` at each obstacle `p > 0`; set `parent[p] = p` for obstacles and `p - 1` otherwise.
3. Walk the queries from last to first:
   - Type 1 at `p`: set the tree at `p` to 0, link `prev[p]` and `next[p]`, set the tree at `next[p]` to `next - prev`, and `parent[p] = p - 1`.
   - Type 2 `(x, sz)`: `p = find(x)`; record `max(query(0, p), x - p) >= sz`.
4. Reverse the recorded answers.

## Complexity

- **Time:** O(q log X) where X is the largest coordinate (union-find adds near-constant amortised cost).
- **Space:** O(X).
