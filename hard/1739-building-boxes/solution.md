# 1739. Building Boxes

**Difficulty:** Hard · **Tags:** Math, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/building-boxes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Unit boxes go into a cubic room. A box may sit on another only if each of the lower box's four side faces touches a wall or another box. Place `n` boxes so that as few as possible touch the floor, and return that number.

## Idea

Push everything into a corner. The best shape is a staircase pyramid: a floor triangle of `1 + 2 + ... + k` boxes carries a triangle of `k - 1` rows, which carries one of `k - 2`, and so on. A pyramid of `k` layers holds `T(k) = 1 + 3 + 6 + ... = k(k+1)(k+2)/6` boxes with `k(k+1)/2` on the floor.

Take the largest `k` with `T(k) <= n`. The boxes left over are added along the outer diagonal of the floor: the first new floor box allows 1 box in total (itself), the second allows 2 (itself plus one stacked above it, now supported), the `j`-th allows `j`. So keep adding floor boxes `j = 1, 2, 3, ...` until the remaining count reaches zero.

## Steps

1. Grow `k` while `T(k + 1) <= n`, keeping the running total `T(k)`.
2. Set `floor = k(k+1)/2` and `rest = n - T(k)`.
3. For `j = 1, 2, ...` while `rest > 0`: add one floor box and subtract `j` from `rest`.
4. Return `floor`.

## Complexity

- **Time:** O(n^(1/3)) for the pyramid layers plus O(n^(1/3)) for the extra diagonal (it has fewer than `k + 2` boxes).
- **Space:** O(1).
