# 1388. Pizza With 3n Slices

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/pizza-with-3n-slices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A circular pizza has `3n` slices of given sizes. You repeatedly take a slice, and two friends take its current neighbours. Return the largest total you can collect.

## Idea

The rounds look complicated, but they reduce to a clean statement: the sets of slices you can end up with are exactly the sets of `n` slices with no two adjacent on the circle. Each pick removes its two neighbours, so your slices are never adjacent; conversely, any non-adjacent choice of `n` out of `3n` can be taken in some order, because there is always a chosen slice whose current neighbours are both unchosen.

So the task is: choose `n` non-adjacent elements of a circular array with the largest sum. Break the circle by solving two linear problems, one without the first slice and one without the last, since they cannot both be taken. The linear problem is a DP like House Robber with a count: `dp[i][j]` is the best sum from the first `i` slices taking at most `j`, with `dp[i][j] = max(dp[i-1][j], dp[i-2][j-1] + a[i])`. Allowing "at most `j`" is safe: in a line of `3n - 1` slices a non-adjacent set of fewer than `n` can always be extended, and sizes are positive.

## Steps

1. Let `pick = len / 3`.
2. Run the DP on `slices[1:]` and on `slices[:-1]`.
3. Return the larger of the two results.

## Complexity

- **Time:** O(len × n) = O(n²).
- **Space:** O(len × n) for the table (two rows would suffice).
