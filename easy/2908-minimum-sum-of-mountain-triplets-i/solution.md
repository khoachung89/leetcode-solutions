# 2908. Minimum Sum of Mountain Triplets I

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick three positions `i < j < k` so that the middle value is strictly larger than both outer values, and minimise the sum of the three values. Return `-1` if no such triple exists.

## Idea

Fix the middle (the peak) instead of the whole triple. For a given peak, the outer values are independent: the best choice on the left is simply the smallest value before the peak, and on the right the smallest value after it. If either minimum is not below the peak, no smaller value on that side exists, so this peak cannot work. With `n <= 50`, scanning both sides for every peak is plenty fast (the "II" version precomputes the minima).

## Steps

1. For every `j` from 1 to `n - 2`, compute `left = min(nums[0..j-1])` and `right = min(nums[j+1..n-1])`.
2. If both are smaller than `nums[j]`, the triple sum is `left + nums[j] + right`; keep the minimum.
3. Return the minimum, or `-1` if no peak worked.

## Complexity

- **Time:** O(n^2), an O(n) scan per peak.
- **Space:** O(1).
