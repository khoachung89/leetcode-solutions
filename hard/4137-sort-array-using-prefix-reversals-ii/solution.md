# 4137. Sort Array Using Prefix Reversals II

**Difficulty:** Hard · **Tags:** Array, Graph, Breadth-First Search, Shortest Path, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `0..n-1` with `n <= 8`. Each allowed move flips a prefix of one of the given lengths and has its own price. Find the cheapest way to sort the array, or `-1` if it cannot be sorted.

## Idea

With at most 8 elements there are at most `8! = 40320` arrangements. Treat each arrangement as a graph node and each allowed prefix flip as a weighted edge. The question is then a single-source shortest path with positive weights, which is exactly Dijkstra's algorithm. If the sorted arrangement is never reached, it is unreachable and the answer is `-1`.

## Steps

1. Start Dijkstra from the given arrangement with distance 0.
2. Pop the cheapest arrangement; if it is sorted, return its distance.
3. Otherwise apply every allowed flip, and relax the resulting arrangement with the move's cost.
4. If the queue empties, return `-1`.

States are stored as tuples (Python), joined strings (JS/TS) or an integer packing 3 bits per element (C#).

## Complexity

- **Time:** O(n! · m · (n + log(n! · m))) where `m = pre.length`: each state is expanded once with `m` flips of cost O(n).
- **Space:** O(n! · n) for the distances.
