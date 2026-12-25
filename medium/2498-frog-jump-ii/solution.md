# 2498. Frog Jump II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/frog-jump-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Stones sit at increasing positions. A frog goes from the first stone to the last and back, landing on each stone at most once (the first and last excepted). The cost is the longest single jump; return the smallest possible cost.

## Idea

Using more stones never makes a jump longer, so assume every stone is used, split between the outward and the return trip. Look at any three consecutive stones `i, i+1, i+2`: one trip skips over `i+1`, so some jump covers at least `stones[i+2] - stones[i]`. Hence the answer is at least the largest such gap. Alternating stones (even indices out, odd indices back) achieves exactly that bound, since every jump then spans one skipped stone. With only two stones the single gap is the answer.

## Steps

1. Start with `stones[1] - stones[0]` (covers the two-stone case).
2. For every `i >= 2`, take the maximum with `stones[i] - stones[i - 2]`.
3. Return the maximum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
