# 3892. Minimum Operations to Achieve At Least K Peaks

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is circular. A peak is strictly larger than both its neighbours. Using only +1 increments, find the fewest operations that leave at least `k` peaks, or -1 if that cannot happen.

## Idea

Peaks cannot be neighbours on the circle, so more than `floor(n / 2)` peaks is impossible; any `k` up to that bound is reachable. Making `i` a peak by raising only `nums[i]` costs `c[i] = max(0, max(left, right) + 1 - nums[i])`, and raising a chosen peak never disturbs another chosen peak, since their neighbours are not chosen. So the task becomes: **pick exactly `k` pairwise non-adjacent positions on a circle with the smallest total cost** (costs are non-negative, so more than `k` never helps).

That is the classic "regret greedy": repeatedly take the cheapest available position `x` with neighbours `l` and `r`, add its cost, then replace the three nodes by one node of value `c[l] + c[r] - c[x]`. Picking that merged node later means "undo `x`, take `l` and `r` instead", which adds one more chosen position. A circular doubly linked list and a heap with lazy deletion make each step O(log n). On the last step we stop before merging, which also handles the tiny circles (two or three nodes left).

## Steps

1. Return 0 if `k = 0`, and -1 if `k > n / 2`.
2. Compute `c[i]`, link the nodes in a circle and push `(c[i], i)` into a min-heap.
3. Repeat `k` times: pop until the entry is alive and current; add its value; unless this was the last pick, merge it with its two neighbours as described and push the new value.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
