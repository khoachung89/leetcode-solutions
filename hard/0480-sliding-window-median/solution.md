# 480. Sliding Window Median

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sliding Window, Heap (Priority Queue), Treap · [Problem on LeetCode](https://leetcode.com/problems/sliding-window-median/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Slide a window of size `k` across the array one step at a time and report the median of every window position (the average of the two middle values when `k` is even).

## Idea

Sorting every window costs O(n · k log k). We want a structure that supports "add a value", "remove a value" and "read the middle" quickly. The two-heap trick from a running median does the first and the third: a max-heap `low` keeps the smaller half and a min-heap `high` keeps the larger half, with `low` holding the same number of values or one more. The median is then `low`'s top, or the average of both tops.

Heaps cannot delete an arbitrary value, so we delete **lazily**: record the outgoing value in a `delayed` count, and adjust the live size of the half it belongs to (it is in `low` if it is `<=` the top of `low`, otherwise in `high`). The stale copy stays inside the heap and is thrown away only when it reaches a top, which is the only place where it could cause harm. After every add or remove we rebalance by live sizes and prune any stale value that surfaced at a top.

Take care with overflow: the average of two large 32-bit values must be computed in floating point or 64 bits.

## Steps

1. For each index `i`, add `nums[i]`: into `low` if it is `<=` `low`'s top (or `low` is empty), else into `high`; rebalance.
2. If `i >= k`, remove `nums[i - k]` lazily: increase `delayed`, decrease the live size of its half, prune that heap if the value is its top; rebalance.
3. Rebalancing moves one top across when `low` has two more live values than `high`, or fewer than `high`, then prunes the heap that lost its top.
4. If `i >= k - 1`, append the median.

## Complexity

- **Time:** O(n log n): every value is pushed and popped a constant number of times.
- **Space:** O(n) in the worst case, since stale values can linger in the heaps.
