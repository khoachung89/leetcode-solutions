# 3092. Most Frequent IDs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/most-frequent-ids/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A collection receives a stream of updates: step `i` adds `freq[i]` copies of ID `nums[i]` (a negative `freq[i]` removes copies). After every step, report how many copies the most frequent ID has (0 when the collection is empty).

## Idea

Keep the live count of each ID in a hash map. To get the maximum count quickly, push `(count, id)` into a max-heap after every update. Old entries for the same ID stay in the heap, but they are easy to recognise: their count no longer matches the map. Before reading the top, pop such stale entries ("lazy deletion"). Each pushed entry is popped at most once, so the total work stays O(n log n).

Counts can reach `10^5 · 10^5 = 10^10`, so C# uses `long`.

## Steps

1. For each step, update `count[nums[i]] += freq[i]` and push `(new count, id)`.
2. While the heap's top count differs from the map's count for that ID, pop it.
3. Record the top count (0 if the heap is empty).

## Complexity

- **Time:** O(n log n), one push and at most one pop per step amortised.
- **Space:** O(n) for the map and the heap.
