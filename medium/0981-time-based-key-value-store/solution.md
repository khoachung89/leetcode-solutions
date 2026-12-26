# 981. Time Based Key-Value Store

**Difficulty:** Medium · **Tags:** Hash Table, String, Binary Search, Design · [Problem on LeetCode](https://leetcode.com/problems/time-based-key-value-store/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a store that keeps every version of each key. `set(key, value, timestamp)` records a version; `get(key, timestamp)` returns the value of the latest version recorded at or before that time, or `""` when there is none.

## Idea

Per key we need "the last timestamp that is `<= t`", which is a predecessor search in a sorted list. The problem promises that the timestamps passed to `set` only grow, so simply appending keeps each key's list sorted: no tree or re-sorting is needed. `get` runs a binary search for the first timestamp greater than `t` (an upper bound); the version just before it is the answer, and if that position is 0 no version is old enough.

Keeping timestamps and values in two parallel lists makes the binary search work on plain integers.

## Steps

1. Keep a hash map from key to `(times, vals)`.
2. `set`: append the timestamp and value to that key's lists.
3. `get`: if the key is unknown return `""`. Otherwise binary-search the smallest index `lo` with `times[lo] > t`; return `vals[lo - 1]` if `lo > 0`, else `""`.

## Complexity

- **Time:** O(1) per `set`, O(log m) per `get`, where `m` is the number of versions of that key.
- **Space:** O(total number of `set` calls).
