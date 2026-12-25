# 3779. Minimum Number of Operations to Have Distinct Elements

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation removes the first three elements of the array (or everything, if fewer remain). Find the fewest operations after which the remaining elements are all distinct.

## Idea

After `t` operations the remaining array is the suffix starting at index `3t`. A suffix has distinct elements exactly when it starts after the last index `i` whose value also appears later. Scanning from the right with a set finds that index: it is the first index whose value is already in the set. Index `i` is removed by operation number `i // 3 + 1`. If no duplicate exists, no operation is needed.

## Steps

1. Scan from the right, adding values to a set.
2. At the first value already in the set (index `i`), return `i // 3 + 1`.
3. If the scan finishes, return 0.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
