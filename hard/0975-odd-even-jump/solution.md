# 975. Odd Even Jump

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Stack, Sorting, Monotonic Stack, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/odd-even-jump/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a starting index you jump only to the right, alternating two rules. On jumps 1, 3, 5, ... you go to the smallest value that is at least the current value; on jumps 2, 4, 6, ... to the largest value that is at most the current value; ties go to the leftmost index. Count the starting indices from which this process reaches the last index.

## Idea

Two separate questions:

1. **Where does each jump go?** For every `i` we need `higher[i]` (target of an odd jump) and `lower[i]` (target of an even jump). Sort the indices by `(value, index)`. In that order, the odd-jump target of `i` is the first index that comes after `i` in the sorted order *and* lies to the right of `i`. Walking the sorted order with a stack of indices that still wait for a target finds all of them at once: when index `j` arrives, it is the target of every stacked index smaller than `j`. The stack holds positions that decrease from bottom to top, so popping while the top is smaller than `j` removes exactly the waiting indices to the left of `j`. For `lower`, sort by `(-value, index)` and run the same routine.
2. **Who reaches the end?** Let `odd[i]` be true when, standing at `i` with an odd jump next, we eventually land on the last index; `even[i]` likewise for an even jump next. Then `odd[i] = even[higher[i]]` and `even[i] = odd[lower[i]]` (false when there is no target), and both are true at the last index. Fill from right to left. Every start begins with jump 1, so the answer counts the `i` with `odd[i]` true.

## Steps

1. Sort indices by `(arr[i], i)`; build `higher` with the stack routine.
2. Sort indices by `(-arr[i], i)`; build `lower` the same way.
3. Set `odd[n-1] = even[n-1] = true`; for `i` from `n-2` down to 0 apply the two transitions.
4. Return the number of `i` with `odd[i]` true.

## Complexity

- **Time:** O(n log n) for the two sorts; the stack passes and the DP are O(n).
- **Space:** O(n).
