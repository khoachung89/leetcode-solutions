# 1536. Minimum Swaps to Arrange a Binary Grid

**Difficulty:** Medium · **Tags:** Array, Greedy, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an `n x n` grid of 0s and 1s we may swap two neighbouring rows. Find the fewest swaps that leave only zeros above the main diagonal, or `-1` if it cannot be done.

## Idea

Only one number per row matters: how many zeros it ends with. Row `i` (0-based) needs at least `n - 1 - i` trailing zeros, so the demand shrinks as we go down. Fill the rows from the top. For row `i`, take the **nearest** row at or below `i` that has enough trailing zeros and bubble it up with adjacent swaps. Taking the nearest one is safe: every row it jumps over had too few zeros for position `i`, and since the demands only get smaller further down, the order among the skipped rows (which is preserved) is as good as any. If no row fits, the grid is impossible.

## Steps

1. Compute `zeros[r]`, the trailing zero count of each row.
2. For `i = 0 .. n - 1`: find the smallest `j >= i` with `zeros[j] >= n - 1 - i`. If none, return `-1`.
3. Move `zeros[j]` up to index `i` by adjacent swaps, adding `j - i` to the answer.
4. Return the total.

## Complexity

- **Time:** O(n²): counting zeros, plus at most `n` bubble moves of length up to `n`.
- **Space:** O(n) for the counts.
