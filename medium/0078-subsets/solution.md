# 78. Subsets

**Difficulty:** Medium · **Tags:** Array, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of distinct integers, return every possible subset of it (the power set), including the empty set and the whole array. Subsets may be listed in any order.

## Idea

Each number is either in a subset or not, so `n` numbers give `2^n` subsets. Build them incrementally: if `result` holds all subsets of the first `i` numbers, then the subsets of the first `i + 1` numbers are those same subsets (without `nums[i]`) plus a copy of each with `nums[i]` appended. The list doubles with every number.

```
start        [[]]
add 1        [[], [1]]
add 2        [[], [1], [2], [1,2]]
add 3        [[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]
```

The same set can be produced with a bitmask from `0` to `2^n - 1` (bit `j` set means `nums[j]` is included) or with a backtracking include/exclude search; all three take the same time.

## Steps

1. `result = [[]]`.
2. For each `x` in `nums`: take the current size `m`, and for `i` in `0..m-1` append `result[i] + [x]`.
3. Return `result`.

## Complexity

- **Time:** O(n · 2^n): there are 2^n subsets and each copy costs up to O(n).
- **Space:** O(n · 2^n) for the output; O(1) extra.
