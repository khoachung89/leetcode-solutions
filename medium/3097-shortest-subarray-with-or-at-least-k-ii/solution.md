# 3097. Shortest Subarray With OR at Least K II

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same as 3095 (shortest subarray whose OR is at least `k`, or `-1`), but the array can hold 2·10^5 values, so a quadratic scan is too slow.

## Idea

OR is monotone: growing a window never lowers it, shrinking never raises it. That is exactly what a sliding window needs. The difficulty is removing an element from an OR, which is not invertible. The fix is to count, for each of the 31 bit positions, how many window elements have that bit set. Removing an element decrements its bits' counts, and a bit leaves the OR only when its count drops to 0.

Move the right end forward one element at a time. While the window's OR is at least `k`, record its length and drop the left element. Each element enters and leaves once, and each move costs 31 bit operations.

## Steps

1. Keep `cnt[0..30]`, the window's OR `cur`, and `left = 0`.
2. For each `right`, add `nums[right]` to the counts and to `cur`.
3. While `left <= right` and `cur >= k`: update the best length, remove `nums[left]` from the counts (clearing bits that reach 0), and increase `left`.
4. Return the best length, or `-1` if none was found.

## Complexity

- **Time:** O(31·n).
- **Space:** O(31).
