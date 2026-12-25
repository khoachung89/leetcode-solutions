# 3224. Minimum Array Changes to Make Differences Equal

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-array-changes-to-make-differences-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array has even length and values in `0..k`. Changing an element means replacing it with any value in `0..k`. Find the fewest changes so that every mirrored pair `(nums[i], nums[n-1-i])` has the same absolute difference.

## Idea

Fix the common difference `X` and look at one pair `a <= b` with `d = b - a`:

- `X == d`: no change needed.
- Changing one element can create any difference up to `reach = max(b, k - a)` (move `a` to 0 or `b` to `k`). So if `X <= reach`, one change suffices.
- Otherwise both elements must change (two changes always work).

So each pair contributes a step function of `X`: 2 everywhere, minus 1 on `[0, reach]`, minus 1 more at `X = d`. Adding these step functions for all pairs with a difference array and taking a prefix sum gives the total cost for every `X` in `0..k` at once; the answer is the minimum.

## Steps

1. For each mirrored pair compute `d` and `reach`.
2. In a difference array over `X = 0..k`: add 1 on `[0, reach]`, 2 after it (net: `+1` at 0, `+1` at `reach + 1`), and `-1` on the single point `d`.
3. Prefix-sum the array and return the smallest value over `0..k`.

## Complexity

- **Time:** O(n + k).
- **Space:** O(k).
