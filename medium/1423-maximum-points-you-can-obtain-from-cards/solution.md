# 1423. Maximum Points You Can Obtain from Cards

**Difficulty:** Medium · **Tags:** Array, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cards with point values lie in a row. Take exactly `k` cards, each time from the left end or the right end, and return the largest total you can collect.

## Idea

Any way of taking `k` cards from the two ends takes some prefix and some suffix, and what remains is **one contiguous block of `n - k` cards** in the middle. Every such block is reachable. So maximising the taken sum is the same as minimising the sum of a fixed-length window, which a sliding window finds in one pass. (Equivalently, try `i` cards from the left and `k - i` from the right with prefix sums.)

## Steps

1. `window = n - k`, `total = sum(cardPoints)`.
2. Sum the first `window` cards as `cur`; set `smallest = cur`.
3. Slide the window one step at a time: add the card entering on the right, subtract the one leaving on the left, track the minimum.
4. Return `total - smallest`. (When `k == n`, the window is empty and the answer is `total`.)

## Complexity

- **Time:** O(n).
- **Space:** O(1).
