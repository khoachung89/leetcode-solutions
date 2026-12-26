# 1146. Snapshot Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Design, Persistent Data Structure · [Problem on LeetCode](https://leetcode.com/problems/snapshot-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an array-like structure, initially all zeros, that supports writing a value at an index, taking a snapshot (which returns an increasing snapshot id starting at 0), and reading what an index held at the time of a given snapshot.

## Idea

Copying the whole array on every snapshot costs O(length) per snap, which is too much when there are many snaps. Most indexes do not change between snapshots, so store only the **changes**.

For each index keep a history: a list of snapshot ids at which the index was written, with the value written. Writes inside the same snapshot period overwrite the last entry instead of adding one. The ids in each history are increasing, so reading index `i` at snapshot `s` means finding the last entry with id `<= s`: a binary search. Seeding every history with `(0, 0)` makes the "never written" case fall out naturally.

## Steps

1. Constructor: for every index, a history `[(0, 0)]`; current snap id `0`.
2. `set(i, v)`: if the last entry of index `i` has the current snap id, overwrite its value; otherwise append `(snapId, v)`.
3. `snap()`: return the current id and increment it.
4. `get(i, s)`: binary search the history of `i` for the last id `<= s` and return its value.

## Complexity

- **Time:** O(1) for `set` and `snap`, O(log m) for `get`, where `m` is the number of changes recorded for that index.
- **Space:** O(length + number of `set` calls).
