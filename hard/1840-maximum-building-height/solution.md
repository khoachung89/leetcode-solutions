# 1840. Maximum Building Height

**Difficulty:** Hard · **Tags:** Array, Math, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-building-height/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Buildings stand at positions `1..n`; the first has height 0, heights are non-negative, neighbours differ by at most 1, and some positions carry an upper limit. Return the tallest height any building can reach.

## Idea

A limit at position `p` also caps every other position `q` at `limit + |p - q|`. So the stated limits are not the real ones: a low limit can pull down a higher limit nearby. After sorting the limits by position (with `(1, 0)` added), one pass left to right and one pass right to left make every limit exact: each becomes at most its neighbour's limit plus the distance between them. Once neighbouring limits are consistent, the best shape between two of them is a tent: rise from the left limit and from the right limit until the slopes meet. With heights `a`, `b` and distance `d`, the peak is `(a + b + d) // 2`. After the last limit the slope can keep climbing to `n`, which adding `(n, n - 1)` covers.

## Steps

1. Add `(1, 0)` to the limits, sort by position, and append `(n, n - 1)` if `n` has no limit.
2. Left to right: `h[i] = min(h[i], h[i-1] + pos[i] - pos[i-1])`.
3. Right to left: `h[i] = min(h[i], h[i+1] + pos[i+1] - pos[i])`.
4. For each pair of neighbours, the peak is `(h[i-1] + h[i] + d) // 2`; return the largest.

## Complexity

- **Time:** O(m log m) for m limits (sorting dominates).
- **Space:** O(m).

The sum `a + b + d` can exceed 32-bit range, so C# uses `long`.
