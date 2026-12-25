# 3434. Maximum Frequency After Subarray Operation

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming, Greedy, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-frequency-after-subarray-operation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Once, we may pick a subarray and add the same integer to all of its elements. Afterwards, how many elements can equal `k` at most?

## Idea

Adding `x` to a subarray turns exactly the elements equal to `v = k - x` into `k`, and turns the elements already equal to `k` into something else (when `x != 0`). Elements outside the subarray keep their values.

So fix the value `v` we convert. The result is `count(k) + (#v in the subarray) - (#k in the subarray)`. Map each element to `+1` if it equals `v`, `-1` if it equals `k`, else `0`, and find the maximum subarray sum with Kadane's algorithm. Values are at most 50, so trying every `v` costs at most 50 passes. A gain of 0 (doing nothing useful) is always possible.

## Steps

1. `base = count of k`.
2. For every distinct value `v != k`, run Kadane on the `+1 / -1 / 0` sequence and track the best gain (at least 0).
3. Return `base + bestGain`.

## Complexity

- **Time:** O(50 * n).
- **Space:** O(50) for the distinct values.
