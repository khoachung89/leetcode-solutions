# 2295. Replace Elements in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/replace-elements-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of distinct numbers receives a list of operations, each saying "replace the value `a` (which is present) with the value `b` (which is not)". Return the array after all operations.

## Idea

The slow part of a direct simulation is finding where `a` sits, an O(n) scan per operation. Because values are distinct at every moment, a hash map `value -> index` answers that in O(1). Each operation moves one entry of the map: delete `a`, write `b` into the same index, record `b -> index`.

## Steps

1. Copy `nums` and build `where[value] = index`.
2. For each operation `(a, b)`: `i = where[a]`; remove `a` from the map; set `nums[i] = b`; set `where[b] = i`.
3. Return the array.

## Complexity

- **Time:** O(n + m) for n numbers and m operations.
- **Space:** O(n) for the map.
