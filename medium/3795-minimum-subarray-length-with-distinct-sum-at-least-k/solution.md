# 3795. Minimum Subarray Length With Distinct Sum At Least K

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For a contiguous piece of the array, add up its values but count each different value only once. Find the shortest piece whose total reaches `k`, or `-1` if no piece does.

## Idea
All values are positive, so widening a window can only keep or raise its distinct-value sum, and narrowing can only keep or lower it. That monotonicity is exactly what a **sliding window** needs: for every right end, move the left end forward as long as the window still reaches `k`, recording the length each time.

To maintain the distinct sum, keep a count of each value inside the window: a value joins the sum when its count goes from 0 to 1 and leaves it when its count drops back to 0.

## Steps
1. Keep `count` (value -> occurrences in the window), `distinctSum` and `left = 0`.
2. For each `right`: add `nums[right]` (update the sum if it is new to the window).
3. While `distinctSum >= k`: record `right - left + 1`, remove `nums[left]` (update the sum if its count hits 0) and advance `left`.
4. Return the best length, or `-1` if none was recorded.

## Complexity
- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(n) for the counts.
