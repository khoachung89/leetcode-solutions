# 1760. Minimum Limit of Balls in a Bag

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each operation splits one bag into two non-empty bags. With at most `maxOperations` splits, make the largest bag as small as possible and return that size.

## Idea
Turn the question around: for a given cap `c`, how many splits are needed so that no bag exceeds `c`? A bag of `x` balls needs `ceil(x / c) - 1 = (x - 1) // c` splits, independently of the others. That count only falls as `c` grows, so the smallest feasible cap can be found by binary search between 1 and the largest bag.

## Steps
1. Set `lo = 1`, `hi = max(nums)`.
2. For the middle cap, sum `(x - 1) // cap` over all bags.
3. If the sum fits in `maxOperations`, the cap is feasible: move `hi` down to it; otherwise move `lo` above it.
4. Return `lo` when the range closes.

## Complexity
- **Time:** O(n log M), where M is the largest bag.
- **Space:** O(1).
