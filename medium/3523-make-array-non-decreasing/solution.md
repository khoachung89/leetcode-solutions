# 3523. Make Array Non-decreasing

**Difficulty:** Medium · **Tags:** Array, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/make-array-non-decreasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may repeatedly collapse a contiguous block of the array into one element equal to the block's maximum. The final array must be non-decreasing; return the largest length it can have.

## Idea

Every element of the final array is the maximum of a block, and the blocks cover the array in order. An element `x` that is smaller than some earlier element can never end up as its own block: the block holding that earlier, larger element has a value at least that large, so `x`'s block would break the order. Such an `x` must be absorbed into the block before it.

On the other hand, every element that is at least the running maximum (a "record") can start its own block: put each non-record element into the block of the most recent record. Each block's maximum is then its record, and records never decrease. So the answer is simply the number of records.

## Steps

1. Walk the array keeping `best`, the maximum so far, and a counter.
2. If `x >= best`, count it and set `best = x`.
3. Return the counter.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
