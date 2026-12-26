# 1856. Maximum Subarray Min-Product

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack, Prefix Sum, Cartesian Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-min-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a contiguous piece of a positive array, multiply its smallest element by its sum. Return the largest such value over all non-empty pieces, taken modulo 10^9 + 7 only at the end (the maximum is chosen on the exact values).

## Idea

Fix which element is the minimum. If `nums[k]` is the minimum, the sum should be as large as possible, and since all numbers are positive that means stretching the window left and right until a smaller value blocks it. So each element only needs its widest window: from just after the previous smaller element to just before the next smaller one. A monotonic stack finds both borders in one pass, and prefix sums give each window's sum in O(1).

When an element is popped from an increasing stack, the element that pops it is its next smaller (or equal) element and the element below it on the stack is its previous smaller one, which is exactly its window. With equal values the first copy gets a shortened window, but the last copy of the run gets the full one, so the maximum is still found.

The product can reach 10^7 * 10^12 = 10^19, more than a signed 64-bit integer holds: Python uses big integers, JS/TS use `BigInt` for the product, C# uses `ulong`.

## Steps

1. Build prefix sums `prefix[i + 1] = prefix[i] + nums[i]`.
2. Walk `i` from 0 to `n`, with a sentinel value 0 at `i = n`.
3. While the top of the stack has a value `>= nums[i]`, pop `k`. Its window is `[left, i - 1]`, where `left` is one past the new top (or 0 if the stack is empty). Update the answer with `nums[k] * (prefix[i] - prefix[left])`.
4. Push `i`.
5. Return the best product modulo 10^9 + 7.

## Complexity

- **Time:** O(n), each index is pushed and popped once.
- **Space:** O(n) for the prefix sums and the stack.
