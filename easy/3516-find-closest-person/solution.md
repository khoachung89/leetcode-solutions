# 3516. Find Closest Person

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/find-closest-person/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two people at positions `x` and `y` walk at the same speed toward a third person at `z`. Report 1 if the first arrives first, 2 if the second does, 0 if they arrive together.

## Idea

Equal speeds mean arrival order is just the order of distances `|x - z|` and `|y - z|`.

## Steps

1. Compute both distances.
2. Return 0 if equal, else 1 or 2 for the smaller.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
