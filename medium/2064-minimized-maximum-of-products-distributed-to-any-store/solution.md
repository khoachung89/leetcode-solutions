# 2064. Minimized Maximum of Products Distributed to Any Store

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each product type has some quantity and must be split among stores, every store taking at most one type. With `n` stores, make the largest amount any store receives as small as possible.

## Idea

Fix a cap `x` on what one store may hold. A type with quantity `q` then needs `ceil(q / x)` stores, and the cap is feasible when those counts add up to at most `n`. Raising the cap never needs more stores, so feasibility is monotone and we can binary search the smallest feasible cap between 1 and the largest quantity.

## Steps

1. Search `x` in `[1, max(quantities)]`.
2. For the middle value, sum `ceil(q / mid)` over all quantities.
3. If the sum is at most `n`, the answer is `mid` or smaller: `hi = mid`. Otherwise `lo = mid + 1`.
4. Return `lo`.

## Complexity

- **Time:** O(m log M), with `m` types and `M` the largest quantity.
- **Space:** O(1).
