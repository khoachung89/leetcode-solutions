# 1705. Maximum Number of Eaten Apples

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-eaten-apples/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On day `i` a tree grows `apples[i]` apples that rot after `days[i]` days (they can be eaten on days `i` to `i + days[i] - 1`). You eat at most one apple per day, and may keep eating after the last growing day. Return the most apples you can eat.

## Idea

Each day, if any good apple is available, eating one is never worse than skipping. The only choice is which one: eat the apple that rots soonest. Any apple that rots later stays edible at least as long, so swapping an optimal plan's choice for the soonest-rotting apple never breaks it (exchange argument).

A min-heap of batches keyed by rot day gives that apple in O(log n). Each day: add the new batch, drop batches that have rotted or run out, then eat one from the top batch.

After the last growing day nothing new arrives, so instead of stepping day by day we can take the top batch and eat `min(count, rotDay - day)` apples at once, which keeps the running time bounded by the number of batches even when apples last up to 20000 days.

## Steps

1. Keep a min-heap of `(rotDay, count)`.
2. For `day` from 0 while days remain or the heap is not empty:
   - if apples grow today, push `(day + days[day], apples[day])`;
   - pop batches with `rotDay <= day` or `count == 0`;
   - if the heap is empty, move to the next day;
   - before the last growing day, eat one apple from the top batch;
   - afterwards, pop the top batch, eat `min(count, rotDay - day)` apples and jump that many days.
3. Return the number of apples eaten.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the heap.
