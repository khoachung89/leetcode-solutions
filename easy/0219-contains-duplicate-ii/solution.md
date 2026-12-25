# 219. Contains Duplicate II

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/contains-duplicate-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some value appears twice in an array at two positions whose distance is at most `k`.

## Idea

For each position, the only earlier occurrence of the same value worth checking is the most recent one: it is the closest, so if it is too far, every older one is farther still. A hash map from value to its latest index therefore answers the question in one pass.

(Equivalently: keep a set of the last `k` values as a sliding window and look for the current value in it.)

## Steps

1. Create an empty map `last` (value → latest index).
2. For each index `i` with value `x`: if `x` is in `last` and `i - last[x] <= k`, return true.
3. Set `last[x] = i` and continue.
4. Return false after the loop.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map (O(min(n, k)) with the sliding-window set variant).
