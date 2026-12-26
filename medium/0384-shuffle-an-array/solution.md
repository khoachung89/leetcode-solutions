# 384. Shuffle an Array

**Difficulty:** Medium · **Tags:** Array, Math, Design, Randomized · [Problem on LeetCode](https://leetcode.com/problems/shuffle-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class built from an integer array with two operations: `shuffle()` returns a random ordering of the array in which every possible ordering is equally likely, and `reset()` returns the array in its original order.

## Idea

The **Fisher-Yates shuffle** builds a uniform random permutation in one pass. Go from the last position down to the second: for position `i`, pick `j` uniformly in `0..i` (including `i` itself) and swap `a[i]` with `a[j]`. Positions `i+1..n-1` are already final, and position `i` receives one of the `i + 1` items not placed yet, each with the same chance.

Why it is uniform: the choices are independent and there are `n * (n-1) * ... * 2 * 1 = n!` equally likely sequences of choices, each producing a different permutation, so each of the `n!` permutations has probability exactly `1/n!`.

Two common mistakes produce a biased shuffle:

- swapping every position `i` (all `n` of them) with a random position of the whole array (`0..n-1`) gives `n^n` equally likely outcomes, which is not a multiple of `n!` for `n >= 3`, so some orderings must be more likely than others;
- picking `j` from `0..i-1` (excluding `i`) never leaves an item where it is, so it only produces cyclic permutations (Sattolo's algorithm).

Sorting by random keys also works but costs O(n log n).

For `reset`, keep a copy of the original array and never touch it; each `shuffle` works on a fresh copy and returns it, so a caller that keeps an earlier result is not surprised later.

The tests check single shuffles with `{"$permutationOf": [...]}`. `$sample` cases shuffle tens of thousands of times and check that every ordering comes up about equally often (`$uniformPermutations`; with repeated values, orderings that look the same are merged). The bound is loose, so a correct shuffle practically never fails, yet tight enough to catch both biased variants above.

## Steps

1. Constructor: store a copy of `nums`.
2. `reset()`: return a copy of the original.
3. `shuffle()`: copy the original into `a`; for `i` from `n - 1` down to `1`: pick `j` uniformly in `0..i`, swap `a[i]` and `a[j]`; return `a`.

## Complexity

- **Time:** O(n) per `shuffle` and `reset`.
- **Space:** O(n) for the stored original and the returned copy.
