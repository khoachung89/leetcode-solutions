# 3072. Distribute Elements Into Two Arrays II

**Difficulty:** Hard · **Tags:** Array, Binary Indexed Tree, Segment Tree, Simulation · [Problem on LeetCode](https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Distribute the values into two lists: each new value goes to the list that has more elements strictly greater than it, ties going to the shorter list, then to the first. Return the two lists joined.

## Idea

The simulation is easy, but counting "elements greater than `x`" naively is O(n) per step. Compress the values to ranks and keep one Fenwick tree per list counting how many elements of each rank it holds. Then the count greater than `x` is the list's size minus the prefix count up to `x`'s rank, in O(log n).

## Steps

1. Map every distinct value to a rank 1..m.
2. Put the first two values in `arr1` and `arr2` and add them to their Fenwick trees.
3. For each next value, compute `g1` and `g2` with prefix queries and choose the list by the rule (greater count, then size, then the first list).
4. Append the value and update that list's tree; return `arr1 + arr2`.

## Complexity

- **Time:** O(n log n)
- **Space:** O(n)
