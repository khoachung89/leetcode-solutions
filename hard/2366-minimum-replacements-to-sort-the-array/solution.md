# 2366. Minimum Replacements to Sort the Array

**Difficulty:** Hard · **Tags:** Array, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation takes an element and replaces it by two positive numbers that add up to it, in its place. Find the fewest operations that leave the array in non-decreasing order.

## Idea

The last element never needs to be split: splitting it only makes things harder for everything to its left. So walk from right to left, keeping `limit`, the value the element on the right ended up starting with. An element `x <= limit` stays whole and becomes the new limit. An element `x > limit` must be cut into pieces that are all `<= limit`; the fewest pieces is `k = ceil(x / limit)`, costing `k - 1` operations. Among all ways to cut `x` into `k` pieces, the one that keeps the smallest piece as large as possible is the most even split, whose smallest piece is `floor(x / k)`. A larger leftmost piece leaves more room for the elements still to come, so that becomes the new limit.

Using more than `k` pieces would only cost more and make the smallest piece smaller, so the greedy choice is optimal at every step.

## Steps

1. `limit = nums[last]`, `ops = 0`.
2. For `i` from the second-last index down to 0, with `x = nums[i]`:
   - if `x <= limit`, set `limit = x`;
   - otherwise `k = ceil(x / limit)`, `ops += k - 1`, `limit = floor(x / k)`.
3. Return `ops`.

The count can reach about `10^14`, so C# uses `long`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
