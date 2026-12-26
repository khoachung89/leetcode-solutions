# 1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit

**Difficulty:** Medium · **Tags:** Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest contiguous stretch of the array in which no two values differ by more than `limit`.

## Idea

"Every pair differs by at most `limit`" is the same as "max minus min is at most `limit`". That condition is monotone: if a window satisfies it, every smaller window inside does too. So a sliding window works: extend on the right, shrink on the left while the window is invalid.

What remains is reading the window's max and min quickly as both ends move. Two monotonic deques do it in amortized O(1):

- `maxq` keeps values in non-increasing order. A new value pops every smaller value from the back, since those can never again be the maximum while the new one is in the window. The front is the max.
- `minq` is the mirror image for the minimum.

Equal values are kept (pop only strictly smaller / larger), so when the left element leaves, removing one copy from the front when it equals the front is exactly right.

## Steps

1. For each `right`, push `nums[right]` into both deques, popping from the back as described.
2. While `front(maxq) - front(minq) > limit`, drop `nums[left]` from the front of whichever deque starts with it, and move `left` forward.
3. Record `right - left + 1`.

## Complexity

- **Time:** O(n): each value enters and leaves each deque at most once.
- **Space:** O(n) for the deques in the worst case.
