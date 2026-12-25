# 2910. Minimum Number of Groups to Create a Valid Assignment

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the elements into groups so that each group holds only one value and any two group sizes differ by at most 1. Return the smallest possible number of groups.

## Idea

All group sizes are `k` or `k + 1` for some `k`. Every value needs at least one group, so `k` can be at most the smallest frequency. For a fixed `k`, each value with frequency `f` is handled on its own: the fewest groups is `g = ceil(f / (k + 1))`, and that split is possible exactly when `g * k <= f` (with `g` parts, sizes between `k` and `k + 1` cover every total from `g*k` to `g*(k+1)`). Larger `k` never needs more groups, so try `k` from the smallest frequency downwards and return the first total that works. `k = 1` always works, and the loop costs at most `minFreq * distinct <= n` steps.

## Steps

1. Count the frequency of each value.
2. For `k` from `min(freq)` down to 1:
   - for each frequency `f`, set `g = ceil(f / (k + 1))`; if `g * k > f`, this `k` fails;
   - otherwise add `g` to the total.
3. Return the total for the first `k` that works.

## Complexity

- **Time:** O(n): the outer loop runs at most `minFreq` times over `distinct` values, and `minFreq * distinct <= n`.
- **Space:** O(n) for the frequency map.
