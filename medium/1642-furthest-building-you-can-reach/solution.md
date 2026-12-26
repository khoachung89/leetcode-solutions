# 1642. Furthest Building You Can Reach

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/furthest-building-you-can-reach/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk along a row of buildings from the first one. Stepping down or level is free; stepping up by `d` costs either `d` bricks or one ladder. With a fixed stock of bricks and ladders, return the index of the furthest building you can reach.

## Idea

For any prefix of climbs, the best use of `k` ladders is on the `k` largest climbs, paying the rest with bricks. Keep the climbs assigned to ladders in a min-heap. Each new climb goes into the heap; if that gives more climbs than ladders, the smallest one in the heap is switched to bricks. The first time the bricks go negative, the current step cannot be made.

## Steps

1. For each step `i -> i + 1` with climb `d > 0`, push `d` into a min-heap.
2. If the heap holds more than `ladders` climbs, pop the smallest and subtract it from `bricks`.
3. If `bricks < 0`, return `i`.
4. If the loop finishes, return the last index.

## Complexity

- **Time:** O(n log L), where L is the number of ladders (the heap never holds more than L + 1 items).
- **Space:** O(L).
