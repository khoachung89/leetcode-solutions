# 2948. Make Lexicographically Smallest Array by Swapping Elements

**Difficulty:** Medium · **Tags:** Array, Union-Find, Sorting · [Problem on LeetCode](https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two elements may be swapped whenever their values differ by at most `limit`, any number of times. Produce the lexicographically smallest array reachable.

## Idea

Swappability is transitive: if `a` can swap with `b` and `b` with `c`, then `a`, `b`, `c` can be arranged in any order. After sorting the values, two neighbours in sorted order belong to the same group exactly when their gap is at most `limit`; a larger gap splits the groups, because nothing can bridge it. Inside a group any permutation is possible, so the best is to place the group's values in increasing order into the group's positions, also taken in increasing order.

## Steps

1. Sort the indices by their values.
2. Walk the sorted list and cut a new group whenever two consecutive values differ by more than `limit`.
3. For each group, sort its indices; put the group's values (already in increasing order) into those indices in order.

## Complexity

- **Time:** O(n log n) for the sorting.
- **Space:** O(n) for the index order and the result.
