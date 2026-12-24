# 3510. Minimum Pair Removal to Sort Array II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same merging rule as 3507 (merge the leftmost adjacent pair with the smallest sum until the array is non-decreasing, and count merges), but with up to 10^5 elements and values up to 10^9 in absolute value.

## Idea

Simulation is still the answer; what has to be fast is each step.

- **Which pair is next?** Keep a min-heap of `(sum, left index)`. Indices keep their original order inside the shrinking array, so the smallest index among equal sums is the leftmost pair. Entries go stale when a neighbour is merged; check on pop that the left element is alive, still has a right neighbour, and the stored sum equals the current one.
- **Is it sorted yet?** Keep a counter of adjacent pairs that are out of order. A merge of `(i, j)` only touches the pairs `(prev, i)`, `(i, j)` and `(j, next)`, which become `(prev, i)` and `(i, next)`: subtract the old ones, add the new ones. Stop when the counter is 0.
- **Neighbours** come from a doubly linked list over the indices.

Sums can reach about 10^14, so use 64-bit integers.

## Steps

1. Build `prev`/`next` arrays, push every adjacent pair into the heap and count inverted pairs.
2. While the count is positive, pop until a valid entry `(s, i)` appears; let `j = next[i]`.
3. Remove the inversions of the three affected pairs, set `val[i] = s`, unlink `j`, add the inversions of the two new pairs and push their sums.
4. Count the merge.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
