# 1499. Max Value of Equation

**Difficulty:** Hard · **Tags:** Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/max-value-of-equation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Points are given sorted by strictly increasing `x`. Among pairs whose `x` values differ by at most `k`, maximise `yi + yj + |xi - xj|`. At least one valid pair exists.

## Idea

With `i < j` the absolute value opens up: `yi + yj + xj - xi = (yj + xj) + (yi - xi)`. For a fixed right point `j`, the first part is a constant, so we only need the largest `yi - xi` among earlier points with `xj - xi <= k`. That is a sliding-window maximum, the classic job of a monotonic deque:

- the front leaves when its `x` falls more than `k` behind the current one;
- a new point removes from the back every candidate whose `y - x` is not larger, because the new point is both better and will stay in the window longer.

So the front is always the best partner for the current point.

## Steps

1. Keep a deque of `(yi - xi, xi)` with strictly decreasing first components.
2. For each point `(x, y)` in order:
   - pop from the front while `x - front.x > k`;
   - if the deque is not empty, update the answer with `front.diff + y + x`;
   - pop from the back while `back.diff <= y - x`, then push `(y - x, x)`.
3. Return the best value found.

## Complexity

- **Time:** O(n), each point enters and leaves the deque at most once.
- **Space:** O(n) for the deque in the worst case.

A max-heap of `(y - x, x)` with lazy removal of stale tops also works in O(n log n).
