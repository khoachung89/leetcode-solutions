# 2293. Min Max Game

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/min-max-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array whose length is a power of two is repeatedly halved: consecutive pairs collapse into one value, the minimum of the pair for even positions of the new array and the maximum for odd positions. Return the single value left at the end.

## Idea

Just simulate. Each round writes position `i` of the new array from positions `2i` and `2i + 1` of the old one. Since `i <= 2i`, the slot being written has already been read, so the round can overwrite the same array in place; only the first `n / 2` entries matter afterwards.

## Steps

1. Copy the input (so the caller's array is not changed) and let `n` be its length.
2. While `n > 1`: for `i` in `0..n/2-1`, set `a[i] = min(a[2i], a[2i+1])` if `i` is even, else the `max`. Then halve `n`.
3. Return `a[0]`.

## Complexity

- **Time:** O(n), the rounds cost n/2 + n/4 + ... < n.
- **Space:** O(n) for the copy (O(1) extra if the input may be overwritten).
