# 2216. Minimum Deletions to Make Array Beautiful

**Difficulty:** Medium · **Tags:** Array, Stack, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array is "beautiful" when its length is even and every element at an even index differs from the element right after it. Return the fewest elements to remove from the array to make it beautiful (an empty array counts).

## Idea

Think of building the kept array from left to right. Each deletion shifts every later element one place to the left, so an element's position in the kept array is its original index minus the deletions so far. Only pairs that start at an even kept position matter. When such a pair has two equal values, deleting the first of them is always at least as good as anything else: the conflict must be broken, and removing the left one keeps the rest of the array intact. At the end, drop one more element if the kept length is odd.

## Steps

1. `deleted = 0`.
2. For each `i` from `0` to `n - 2`: if `i - deleted` is even and `nums[i] == nums[i + 1]`, increment `deleted` (we delete `nums[i]`).
3. If `n - deleted` is odd, delete the last element too.
4. Return `deleted`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
