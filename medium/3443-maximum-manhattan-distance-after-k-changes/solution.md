# 3443. Maximum Manhattan Distance After K Changes

**Difficulty:** Medium · **Tags:** Hash Table, Math, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A walk on the grid follows the letters N, S, E, W. We may rewrite at most `k` letters. Report the largest Manhattan distance from the start reached at any moment of the walk.

## Idea

Look at each prefix separately. After `t` steps with counts `N, S, E, W`, the distance is `|N - S| + |E - W|`. The steps that work against the dominant direction on each axis number `(t - dist) / 2`; rewriting one of them gains 2. So with `k` changes the prefix can reach `min(dist + 2k, t)`: we can never be farther than the number of steps. The answer is the maximum of this over all prefixes, and the changes may be chosen differently for each prefix because we only need the best moment.

## Steps

1. Keep running counts of N, S, E, W.
2. After step `t`, compute `dist = |N - S| + |E - W|` and the candidate `min(dist + 2k, t)`.
3. Return the largest candidate.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
