# 898. Bitwise ORs of Subarrays

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/bitwise-ors-of-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the bitwise OR of every non-empty contiguous subarray and return how many different results appear.

## Idea

There are O(n^2) subarrays, too many for n up to 5 * 10^4. Group them by their right end. Let `cur` be the set of OR values of the subarrays that end at index `i`. Those ending at `i + 1` are each of these extended by `arr[i + 1]`, plus `arr[i + 1]` alone, so `cur` rolls forward with one step. The key fact: if we fix the right end and move the left end further left, the OR can only gain bits, never lose them. A 30-bit number can gain bits at most 30 times, so `cur` holds at most about 31 distinct values. The union of all the `cur` sets is the answer.

## Steps

1. Keep `seen` (all results) and `cur` (results for subarrays ending at the previous index).
2. For each `x`: `cur = {y | x for y in cur} ∪ {x}`; add all of `cur` to `seen`.
3. Return the size of `seen`.

## Complexity

- **Time:** O(n * 30): each step handles at most about 31 values.
- **Space:** O(n * 30) in the worst case for `seen`, O(30) for `cur`.
