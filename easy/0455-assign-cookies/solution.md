# 455. Assign Cookies

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Greedy, Sorting, Quicksort · [Problem on LeetCode](https://leetcode.com/problems/assign-cookies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each child needs a cookie of at least some size to be happy, and each cookie can go to at most one child (each child gets at most one cookie). Maximize the number of happy children.

## Idea

Satisfying a child with a bigger cookie than necessary wastes size that a greedier child might need. So it pays to match small with small. Sort both lists and walk through the cookies from smallest to largest, keeping a pointer to the least greedy child not yet served:

- if the cookie is big enough for that child, give it and move to the next child;
- if it is not, it is too small for every remaining child as well (they are all at least as greedy), so throw it away.

An exchange argument shows this is optimal: any optimal assignment can be rearranged, without losing a child, into one where the least greedy children get the smallest usable cookies.

## Steps

1. Sort `g` (greed factors) and `s` (cookie sizes).
2. `child = 0`. For each cookie size in increasing order: if `child < len(g)` and `size >= g[child]`, increment `child`.
3. Return `child`.

## Complexity

- **Time:** O(n log n + m log m) for the sorts.
- **Space:** O(log n + log m) for sorting.
