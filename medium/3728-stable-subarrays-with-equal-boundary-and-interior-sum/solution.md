# 3728. Stable Subarrays With Equal Boundary and Interior Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count subarrays of length at least 3 whose first and last elements are equal and also equal the sum of the elements strictly between them.

## Idea

With prefix sums `pre`, the interior sum of `nums[l..r]` is `pre[r] - pre[l+1]`. The conditions become `nums[r] = nums[l]` and `pre[r] = pre[l+1] + nums[l]`. So each left end `l` is described by the pair `(nums[l], pre[l+1] + nums[l])`, and a right end `r` matches exactly the earlier left ends whose pair equals `(nums[r], pre[r])`. A hash map from pair to count answers this in O(1); left end `l = r - 2` is inserted just before handling `r`, which enforces length >= 3.

## Steps

1. Build `pre`.
2. For `r` from 2 to `n - 1`: insert the pair of `l = r - 2`, then add the count stored for `(nums[r], pre[r])`.
3. Return the total (it can exceed 32 bits).

## Complexity

- **Time:** O(n).
- **Space:** O(n).
