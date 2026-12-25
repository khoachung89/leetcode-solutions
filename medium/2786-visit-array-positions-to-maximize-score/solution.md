# 2786. Visit Array Positions to Maximize Score

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/visit-array-positions-to-maximize-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting at index 0 (whose value is always collected), move only to the right, picking any subset of later positions. Each visited value is added to the score, and every move between values of different parity costs `x`. Find the largest score possible.

## Idea

When we decide whether to visit index `j`, the only thing about the path so far that matters is its score and the parity of the value it ended on. So two numbers are enough: `best[0]` and `best[1]`, the best scores of paths that end on an even or an odd value among the positions seen so far. Index `j` with parity `p` can extend the even path or the odd path, paying `x` only for the mismatching one:

`cand = max(best[p], best[1 - p] - x) + nums[j]`

and since skipping `j` is always allowed, `best[p]` becomes `max(best[p], cand)`. Visiting `j` can only help `best[p]` when it gives more, so taking the maximum is safe.

## Steps

1. Set both entries of `best` to minus infinity, then `best[parity(nums[0])] = nums[0]`.
2. For each later value `v` with parity `p`, compute `cand` as above and raise `best[p]` to it if larger.
3. Return the larger of the two entries.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1). The answer can reach about 10^11, so C# uses `long`.
