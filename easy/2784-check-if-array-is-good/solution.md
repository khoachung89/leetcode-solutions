# 2784. Check if Array is Good

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/check-if-array-is-good/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the array is a rearrangement of the special list that holds every number from 1 to `n - 1` once and the number `n` twice, for some `n`.

## Idea

That special list has length `n + 1`, so the array's length alone tells us which `n` to test: `n = len(nums) - 1`. After that it is a plain counting check: every value must lie in `1..n`, values below `n` appear once and `n` appears twice. Since the counts add up to exactly the length, nothing else can sneak in.

## Steps

1. Let `n = len(nums) - 1`; if `n < 1` the answer is false.
2. Count each value, returning false at once for a value outside `1..n`.
3. Check that every count for `1..n-1` is 1 and the count for `n` is 2.

## Complexity

- **Time:** O(n), one pass to count and one to check.
- **Space:** O(n) for the counts.
