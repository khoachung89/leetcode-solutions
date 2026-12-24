# 2940. Find Building Where Alice and Bob Can Meet

**Difficulty:** Hard · **Tags:** Array, Binary Search, Stack, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Buildings stand in a row with given heights. From building `i` a person may move to any building `j > i` that is strictly taller. For each query, Alice starts at one building and Bob at another; return the smallest index of a building both can end up in (standing still counts), or `-1`.

## Idea

Order each query so that `a <= b`.

- If `a == b`, they already meet at `b`.
- If `heights[a] < heights[b]`, Alice can jump straight to `b`, and nothing to the left of `b` is reachable by Bob, so the answer is `b`.
- Otherwise `heights[a] >= heights[b]`, and the meeting building must be some `j > b` taller than `heights[a]` (that also makes it taller than `heights[b]`). We need the **first** index after `b` whose height exceeds a threshold.

Answer those questions offline. Walk the buildings from right to left keeping a monotonic stack of "next greater" candidates: when standing at `i`, the stack holds exactly the indexes to the right of `i` that are not hidden behind a nearer building at least as tall, with heights strictly increasing from the top (nearest) to the bottom (farthest). The first building after `b` taller than `need` is always on the stack when we stand at `b`, and the stack entries taller than `need` form a contiguous block on the far side, so a binary search finds the nearest of them.

## Steps

1. For each query, normalise to `a <= b`; answer the two easy cases directly; otherwise file `(heights[a], query index)` under `b`.
2. For `i` from `n - 1` down to `0`:
   - answer every query filed under `i` by binary searching the stack for the nearest index with height `> need` (`-1` if none);
   - pop indexes whose height is `<= heights[i]`, then push `i`.
3. Return the answers.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n + q).
