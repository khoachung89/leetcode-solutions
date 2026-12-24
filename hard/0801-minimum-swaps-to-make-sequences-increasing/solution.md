# 801. Minimum Swaps To Make Sequences Increasing

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of equal length may exchange the values that sit at the same index. Find the fewest such exchanges that make both arrays strictly increasing (the input guarantees it is possible).

## Idea

Whether index `i` is swapped only matters relative to index `i - 1`. So track two numbers per index: the fewest swaps when index `i` is left alone (`keep`) and when it is swapped (`swap`). Two checks decide which transitions are legal:

- if `a[i-1] < a[i]` and `b[i-1] < b[i]`, index `i` may make the *same* choice as `i - 1`;
- if `a[i-1] < b[i]` and `b[i-1] < a[i]`, it may make the *opposite* choice.

Both can hold at once, so take the minimum over every legal transition.

## Steps

1. Start with `keep = 0`, `swap = 1` for index 0.
2. For each `i >= 1`, set `nkeep = nswap = infinity`.
3. If the same choice is legal: `nkeep = min(nkeep, keep)`, `nswap = min(nswap, swap + 1)`.
4. If the opposite choice is legal: `nkeep = min(nkeep, swap)`, `nswap = min(nswap, keep + 1)`.
5. Move on with `keep, swap = nkeep, nswap`; the answer is `min(keep, swap)` at the end.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), two running values.
