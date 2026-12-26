# 1304. Find N Unique Integers Sum up to Zero

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build any list of `n` different integers whose total is zero. Many lists work; any one of them is accepted.

## Idea

A number and its negative cancel out. Take the pairs `1, -1`, `2, -2`, ... up to `n / 2` pairs: they are all different and sum to zero. If `n` is odd one slot is left over, and `0` fills it without changing the sum (and `0` is not used by any pair).

## Steps

1. For `k` from `1` to `n / 2` (integer division), add `k` and `-k`.
2. If `n` is odd, add `0`.
3. Return the list.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
