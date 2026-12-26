# 974. Subarray Sums Divisible by K

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/subarray-sums-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty contiguous subarrays whose sum is a multiple of `k`. The array may hold negative numbers.

## Idea

The sum of `nums[i..j]` is `P[j+1] - P[i]`, where `P` is the prefix-sum array with `P[0] = 0`. That difference is divisible by `k` exactly when `P[j+1]` and `P[i]` leave the same remainder mod `k`. So the task becomes: count the pairs of prefixes that share a remainder.

Walk the array once, keeping `count[r]` = how many earlier prefixes have remainder `r`. Each new prefix with remainder `r` pairs with all of them, so add `count[r]` to the answer, then increment it. Start with `count[0] = 1` for the empty prefix.

With negative numbers the remainder must be normalised to `0..k-1`: JavaScript, TypeScript and C# return a negative `%` for a negative left side, so use `((x % k) + k) % k`. Python's `%` already does this.

## Steps

1. `count = [0] * k`, `count[0] = 1`, `prefix = 0`, `total = 0`.
2. For each `x`: `prefix = (prefix + x) mod k` (non-negative), `total += count[prefix]`, `count[prefix] += 1`.
3. Return `total`.

## Complexity

- **Time:** O(n + k).
- **Space:** O(k) for the remainder counts.
