# 3690. Split and Merge Array Transformation

**Difficulty:** Medium · **Tags:** Array, Hash Table, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/split-and-merge-array-transformation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One move cuts out a contiguous block of `nums1` and puts it back at any position of what is left. Find the fewest moves that turn `nums1` into `nums2` (which holds the same values in another order).

## Idea

The arrays are tiny (at most 6 elements), so there are at most `6! = 720` arrangements. Treat each arrangement as a node of a graph and each cut-and-paste move as an edge of weight 1: the answer is a shortest path, which breadth-first search finds directly. A hash map keyed by the arrangement records the distance and doubles as the visited set; duplicate values just make some arrangements coincide, which the map handles.

## Steps

1. If `nums1` already equals `nums2`, return 0.
2. BFS from `nums1`. For the current arrangement try every block `[left, right]`, remove it, and reinsert it at every position of the remainder.
3. Skip arrangements already seen; return `d + 1` as soon as the target is produced.

## Complexity

- **Time:** O(n! · n^4): each of the at most `n!` arrangements has O(n^3) moves, each built in O(n).
- **Space:** O(n! · n).
