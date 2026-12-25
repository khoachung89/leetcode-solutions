# 2555. Maximize Win From Two Segments

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximize-win-from-two-segments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Prizes lie on a number line at the given sorted positions (several may share a position). Choose two segments, each of length `k` (integer endpoints, both ends inclusive), and collect every prize inside at least one of them. Return the largest number of prizes you can collect.

## Idea

Two overlapping segments are never better than two disjoint ones that cover the same prizes, so think of the answer as "a right segment plus the best segment entirely to its left". Slide a window over the sorted positions: for each right end `right`, move `left` until the window spans at most `k`; the window covers `right - left + 1` prizes. Keep `best[i]`, the largest window found among the first `i` prizes. The best pair whose right segment ends at `right` is `window + best[left]`, since the left segment must use only prizes before index `left`. Both pointers only move forward.

## Steps

1. `best = [0] * (n + 1)`, `left = 0`, `ans = 0`.
2. For each `right`: advance `left` while `pos[right] - pos[left] > k`.
3. `window = right - left + 1`; `ans = max(ans, window + best[left])`.
4. `best[right + 1] = max(best[right], window)`.
5. Return `ans`.

## Complexity

- **Time:** O(n), each pointer moves at most `n` times.
- **Space:** O(n) for `best`.
