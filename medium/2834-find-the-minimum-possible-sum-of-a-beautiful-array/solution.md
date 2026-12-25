# 2834. Find the Minimum Possible Sum of a Beautiful Array

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build `n` distinct positive integers such that no two of them add up to `target`, and return the smallest possible total, modulo 1e9+7. Both `n` and `target` can be around a billion, so we cannot build the array.

## Idea

This is problem 2829 with huge inputs. Values below `target` come in forbidden pairs `(x, target − x)`; from each pair we keep the smaller one, which gives the safe set `1..⌊target/2⌋` (when `target` is even, `target/2` pairs only with itself, and the values are distinct, so it is safe too). If that is not enough, the next cheapest values are `target, target + 1, ...`: anything at least `target` has no positive partner. So with `m = min(n, ⌊target/2⌋)` and `rest = n − m`, the answer is the sum of `1..m` plus the sum of `rest` consecutive integers starting at `target`, both closed forms.

The raw total reaches about 1e18, which fits a 64-bit signed integer (C#), but not a double, so JavaScript/TypeScript use `BigInt`.

## Steps

1. `m = min(n, target // 2)`, `rest = n − m`.
2. `total = m(m+1)/2 + rest·target + rest(rest−1)/2`.
3. Return `total mod 1e9+7`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
