# 2769. Find the Maximum Achievable Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-achievable-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An integer `x` is achievable if, using at most `t` steps that each change `x` by one and `num` by one at the same time, `x` can be made equal to `num`. Return the largest achievable `x`.

## Idea

To bring a large `x` down to `num`, the best step lowers `x` by one and raises `num` by one, closing the gap by 2. With `t` steps the gap can shrink by at most `2t`, so the largest `x` that still meets `num` is `num + 2t`.

## Steps

1. Return `num + 2 * t`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
