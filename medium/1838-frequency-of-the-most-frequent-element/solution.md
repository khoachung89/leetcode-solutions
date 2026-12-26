# 1838. Frequency of the Most Frequent Element

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/frequency-of-the-most-frequent-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may add 1 to elements of an array, at most `k` times in total. Return the largest number of equal elements you can end up with.

## Idea

Values can only go up, so if a value `t` ends up repeated, its copies came from elements no larger than `t`, and the cheapest ones to raise are those just below `t`. After sorting, the best group for a target `nums[r]` is therefore a contiguous window ending at `r`, and raising it costs `nums[r] * len - sum(window)`. For a fixed left end, moving `r` to the right never lowers the cost (the target rises and the window gets longer), so the best left end only moves forward. That is a sliding window: extend on the right, and shrink from the left while the cost exceeds `k`.

## Steps

1. Sort the array.
2. Move `right` across it, adding `nums[right]` to `windowSum`.
3. While `nums[right] * (right - left + 1) - windowSum > k`, remove `nums[left]` and advance `left`.
4. Track the largest window length.

The cost can reach about `10^10`, so use 64-bit integers in C#.

## Complexity

- **Time:** O(n log n) for the sort; the window is O(n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
