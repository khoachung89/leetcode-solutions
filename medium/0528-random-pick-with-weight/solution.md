# 528. Random Pick with Weight

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Prefix Sum, Randomized · [Problem on LeetCode](https://leetcode.com/problems/random-pick-with-weight/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given positive weights `w`, build an object whose `pickIndex()` returns a random index `i` with probability `w[i] / sum(w)`.

## Idea

Picture the weights laid end to end on a line of length `total = sum(w)`: index `i` owns a stretch as long as `w[i]`. Draw one integer ticket uniformly in `0 .. total-1`; the stretch it lands in is the answer, and its chance is exactly its length over the total.

The stretch boundaries are the prefix sums. The owner of ticket `t` is the first index whose prefix sum is greater than `t`, which a binary search finds in O(log n).

## Steps

1. Constructor: `prefix[i] = w[0] + ... + w[i]`.
2. `pickIndex()`: draw `t` uniformly from `0 .. prefix[-1] - 1`.
3. Return the smallest `i` with `prefix[i] > t` (binary search, or `bisect_right`).

The usual off-by-one is drawing from `1 .. total` and then searching with the wrong comparison; with a 0-based ticket and a strict `>` every index gets exactly `w[i]` tickets.

## Complexity

- **Time:** O(n) to build, O(log n) per pick.
- **Space:** O(n) for the prefix sums.
