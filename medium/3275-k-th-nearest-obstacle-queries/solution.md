# 3275. K-th Nearest Obstacle Queries

**Difficulty:** Medium · **Tags:** Array, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/k-th-nearest-obstacle-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Obstacles are added one by one at points of the plane (all different). After each addition, report the `k`-th smallest Manhattan distance `|x| + |y|` from the origin among the obstacles placed so far, or `-1` while there are fewer than `k` of them.

## Idea

Only the `k` smallest distances matter; anything larger can never become the `k`-th smallest again, because distances are only ever added. Keep those `k` values in a **max-heap**: its top is exactly the `k`-th smallest. A new distance smaller than the top replaces it; a larger one is thrown away.

## Steps

1. For each query compute `d = |x| + |y|`.
2. If the heap has fewer than `k` items, push `d`; otherwise, if `d` is below the top, replace the top with `d`.
3. Record the top when the heap holds `k` items, else `-1`.

## Complexity

- **Time:** O(q log k).
- **Space:** O(k) besides the output.
