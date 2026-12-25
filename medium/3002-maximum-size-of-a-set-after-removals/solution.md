# 3002. Maximum Size of a Set After Removals

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-size-of-a-set-after-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays have the same even length `n`. Remove exactly `n/2` items from each and put what is left of both into one set. How large can that set be?

## Idea

Each array keeps `n/2` items. Split the distinct values into three kinds: values only in `nums1`, values only in `nums2`, and values in both. A value found in only one array can only come from that array, so array 1 can contribute at most `min(only1, n/2)` of its own values, and the same for array 2. Values in both arrays can be kept by whichever array still has room, so they fill the remaining slots. The total can never exceed `n` (the number of kept items), and never exceed the number of distinct values. Hence

`answer = min(min(only1, n/2) + min(only2, n/2) + common, n)`.

Keeping duplicates is never useful, so this greedy count is achievable.

## Steps

1. Build the two sets and count `common = |s1 ∩ s2|`.
2. `only1 = min(|s1| - common, n/2)`, `only2 = min(|s2| - common, n/2)`.
3. Return `min(only1 + only2 + common, n)`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the sets.
