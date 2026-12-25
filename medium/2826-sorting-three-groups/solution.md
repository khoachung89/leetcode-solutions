# 2826. Sorting Three Groups

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/sorting-three-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every value is 1, 2 or 3. One operation deletes one element. Find the fewest deletions that leave the array in non-decreasing order.

## Idea

Deleting the fewest elements is the same as keeping the longest non-decreasing subsequence, but with only three possible values a tiny DP is simpler. Let `f[v]` be the fewest deletions so far if the kept part ends with a value no larger than `v`'s "slot" and we have committed to finishing with `v`. For a new element `x`, staying at value `v` is possible from any earlier state `u <= v`, and costs one deletion unless `x == v`. Three states, constant work per element.

## Steps

1. Start with `f1 = f2 = f3 = 0`.
2. For each `x`: `f1' = f1 + [x != 1]`, `f2' = min(f1, f2) + [x != 2]`, `f3' = min(f1, f2, f3) + [x != 3]`.
3. Return `min(f1, f2, f3)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
