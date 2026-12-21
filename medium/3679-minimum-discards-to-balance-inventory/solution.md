# 3679. Minimum Discards to Balance Inventory

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window, Simulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-discards-to-balance-inventory/)

## What is asked

One item arrives per day, with a given type. Among the items we keep, every window of `w` consecutive days may hold at most `m` items of the same type. An item can only be discarded on the day it arrives. Return the fewest discards that keep every window within the limit.

## Idea

Scan the days in order and keep an item whenever that does not break the limit in the window ending today; otherwise discard it. Keeping an item never costs more than discarding it: if an optimal plan discards today's item but keeps a later item `j` of the same type that it could have kept instead, swapping the two decisions keeps every window valid (today's item leaves the windows earlier than `j` does) and does not change the count. So the greedy choice is safe.

To apply the rule quickly, maintain for the window `[i - w + 1, i]` how many kept items of each type it contains: when day `i - w` drops out of the window, decrease its type's count only if that item was kept.

## Steps

1. Keep a map `count` (type -> kept items in the window) and a flag `kept[i]` per day.
2. For each day `i`: if `i >= w` and day `i - w` was kept, decrement its type.
3. If `count[type] >= m`, discard (add 1 to the answer); otherwise keep it and increment `count[type]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the flags and the map.
