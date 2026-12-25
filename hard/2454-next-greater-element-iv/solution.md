# 2454. Next Greater Element IV

**Difficulty:** Hard · **Tags:** Array, Binary Search, Stack, Sorting, Heap (Priority Queue), Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/next-greater-element-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each position, look to its right and find the **second** element that is strictly larger than it; report that value, or `-1` if fewer than two larger elements follow.

## Idea

The classic next-greater-element trick keeps a decreasing stack of indices still waiting for a larger value. Here an index needs to be "hit" twice, so give it two waiting rooms:

- `first`: indices that have not yet seen any larger value.
- `second`: indices that have seen exactly one larger value.

When a new value `x` arrives, it first settles indices in `second` (their answer is `x`), and then promotes the indices it beats in `first` into `second`. Order matters: an index promoted by `x` must not be settled by the same `x`, so we settle `second` before promoting. Both stacks stay decreasing from bottom to top; the promoted block is moved in its original order, and everything left in `second` is at least `x`, larger than any promoted value.

## Steps

1. Pop from `second` while its top value is below `x`; set those answers to `x`.
2. Pop from `first` while its top value is below `x`; collect them.
3. Push the collected indices onto `second` in their original bottom-to-top order.
4. Push the current index onto `first`.

## Complexity

- **Time:** O(n): each index is pushed and popped at most once per stack.
- **Space:** O(n).
