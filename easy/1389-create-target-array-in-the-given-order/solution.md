# 1389. Create Target Array in the Given Order

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/create-target-array-in-the-given-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start with an empty list and process two equal-length arrays pair by pair: each pair says "put this value at this position", pushing whatever is already there one place to the right. Return the final list.

## Idea

This is a direct simulation. Every language has a list insert that shifts the tail (`list.insert`, `splice`, `List<T>.Insert`). The input is promised to be valid, so each position is at most the current length. With at most 100 elements, the quadratic cost of shifting is irrelevant.

## Steps

1. Start with an empty list.
2. For each `k`, insert `nums[k]` at position `index[k]`.
3. Return the list.

## Complexity

- **Time:** O(n^2) in the worst case, because each insert may shift up to n items.
- **Space:** O(n) for the result.
