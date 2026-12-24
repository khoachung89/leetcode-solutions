# 1675. Minimize Deviation in Array

**Difficulty:** Hard · **Tags:** Array, Greedy, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimize-deviation-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Any even element may be halved and any odd element may be doubled, as often as we like. The deviation is the gap between the largest and smallest element. Return the smallest deviation that can be reached.

## Idea

Each number can only take a small, fixed set of values. An odd `x` can be `x` or `2x` (after doubling it is even, and halving just brings it back). An even `x` can be itself or any value reached by halving until it turns odd. In every case the **largest** reachable value is: `2x` for odd `x`, `x` for even `x`.

So start every number at its largest value. From now on numbers can only go down. The deviation is `max - min`; lowering any element other than the maximum can only lower the min or leave it, which never helps. The only useful move is to halve the current maximum, which is possible while it is even. Keep the values in a max-heap, track the minimum, record `max - min` after each step, and stop as soon as the maximum is odd: it can no longer shrink, so no later state can do better.

## Steps

1. Double every odd number; push all numbers into a max-heap; `low` = the smallest of them.
2. `best = max - low`.
3. While the maximum is even: pop it, halve it, update `low`, push it back, and set `best = min(best, max - low)`.
4. Return `best`.

## Complexity

- **Time:** O(n log n · log M), where M is the largest value: each number is halved at most log M times, and each halving is a heap operation.
- **Space:** O(n) for the heap.
