# 1552. Magnetic Force Between Two Balls

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/magnetic-force-between-two-balls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Place `m` balls into distinct baskets at the given positions so that the smallest distance between any two balls is as large as possible. Return that largest possible minimum distance.

## Idea

Turn the optimisation into a yes/no question: "can every pair of balls be at least `d` apart?" That question is monotone: if `d` works, every smaller `d` works too. So binary search on `d`. To answer it, sort the positions and place balls greedily from the left, putting each next ball in the first basket at least `d` past the previous one; placing a ball as early as possible never removes options for later balls.

## Steps

1. Sort the positions.
2. Search `d` in `[1, (max - min) / (m - 1)]` (the upper bound is the even spread).
3. For a candidate `d`, count greedily placed balls; feasible if the count reaches `m`.
4. Keep the largest feasible `d` (upper-middle binary search: move `lo` up on success, `hi` down on failure).

## Complexity

- **Time:** O(n log n + n log R) where `R` is the position range.
- **Space:** O(n) for the sorted copy.
