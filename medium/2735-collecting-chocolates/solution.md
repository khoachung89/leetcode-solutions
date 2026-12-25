# 2735. Collecting Chocolates

**Difficulty:** Medium · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/collecting-chocolates/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` chocolate types placed in a circle of `n` slots, and slot `i` has a price `nums[i]`. A paid operation (cost `x`) shifts every type one slot along the circle. Buying a chocolate costs the price of the slot it currently sits in. Return the least total cost to own one chocolate of every type.

## Idea

Fix how many shifts `k` we perform in total (`0 <= k < n`; `n` or more shifts never helps). With `k` shifts available, type `i` passes through slots `i, i+1, ..., i+k` (mod `n`) and can be bought at the cheapest of them. So the cost for a given `k` is `k * x + sum over i of min(nums[i..i+k])`.

The window for `k` is the window for `k - 1` plus one more slot, so keep a running minimum per type and update it with `nums[(i + k) % n]` as `k` grows. Each `k` then costs O(n).

## Steps

1. `best[i] = nums[i]`, `answer = sum(nums)`.
2. For `k = 1 .. n-1`: set `best[i] = min(best[i], nums[(i + k) % n])` for every `i`, then `answer = min(answer, k * x + sum(best))`.
3. Return `answer`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).

The total can exceed 32 bits (`n * 10^9`), so use a 64-bit result.
