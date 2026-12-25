# 40. Combination Sum II

**Difficulty:** Medium · **Tags:** Array, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/combination-sum-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of positive numbers that may contain repeats, and a target, list every distinct combination of elements that sums to the target. Each element of the list can be used at most once, and no combination may appear twice.

## Idea

This is [Combination Sum](../0039-combination-sum/solution.md) with two changes:

- Each element is used once, so after picking index `i` the recursion continues from `i + 1`.
- The input has duplicates, so picking "the first 1" or "the second 1" as the next element would give the same combination twice. After sorting, equal values sit next to each other. At one level of the recursion (one position in the combination) we try each *value* only once: if `candidates[i] == candidates[i - 1]` and `i > start`, skip it.

The check is `i > start`, not `i > 0`: using the second `1` *right after* the first `1` (going one level deeper) is fine and gives combinations like `[1, 1, 6]`.

## Steps

1. Sort the candidates.
2. `backtrack(start, remaining)` with a shared `path`:
   - If `remaining == 0`, record a copy of `path`.
   - For each `i` from `start`:
     - If `candidates[i] > remaining`, break (everything after is larger).
     - If `i > start` and `candidates[i] == candidates[i - 1]`, continue.
     - Push, recurse with `backtrack(i + 1, remaining - candidates[i])`, pop.
3. Return the recorded combinations.

## Complexity

- **Time:** O(2^n · n) in the worst case: each element is in or out, and recording a combination costs O(n). Sorting and pruning make it much faster in practice.
- **Space:** O(n) for the recursion and the current path, plus the output.
