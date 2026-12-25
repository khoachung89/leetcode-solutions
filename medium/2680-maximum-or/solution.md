# 2680. Maximum OR

**Difficulty:** Medium · **Tags:** Array, Greedy, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-or/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may double elements of an array at most `k` times in total (any element, any number of times). Return the largest possible bitwise OR of the whole array afterwards.

## Idea

Doubling is a left shift. The highest set bit of the final OR decides most of its value, and shifting one element by all `k` positions pushes its top bit higher than any split of the shifts could. So the best plan always spends all `k` doublings on a single element. Try each element as that one: the OR of the rest comes from a prefix OR and a suffix OR, which keeps each try O(1).

## Steps

1. Build `suffix[i]`, the OR of `nums[i..]`.
2. Walk left to right with `prefix`, the OR of the elements already passed.
3. For each `i`, the candidate is `prefix | (nums[i] << k) | suffix[i + 1]`; keep the maximum.
4. Use 64-bit integers: `nums[i] << k` can exceed 32 bits (BigInt in JS/TS).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the suffix array.
