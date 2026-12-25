# 2865. Beautiful Towers I

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/beautiful-towers-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We build one tower per position, each of height at least 1 and at most its limit `maxHeights[i]`. The heights must form a "mountain": never decreasing up to some peak, never increasing after it. Return the largest possible total height. Here `n` is at most 1000.

## Idea

Fix the peak. The peak can take its full limit. Moving left, a tower can be no taller than its own limit and no taller than the tower just to its right (closer to the peak), and taking the larger of the allowed values never hurts the towers further out. So the best height at `i` is the minimum of the limits between `i` and the peak: a running minimum. The same holds to the right. Trying all `n` peaks costs O(n²), fine for this size. (Problem 2866, Beautiful Towers II, removes the extra factor of `n` with a monotonic stack.)

## Steps

1. For each peak `p`, start with `total = cap = maxHeights[p]`.
2. Walk left from `p`: `cap = min(cap, maxHeights[i])`, add `cap`.
3. Reset `cap` and walk right the same way.
4. Keep the best total. Use 64-bit sums: the total can pass 2^31.

## Complexity

- **Time:** O(n²).
- **Space:** O(1).
