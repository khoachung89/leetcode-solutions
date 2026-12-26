# 1004. Max Consecutive Ones III

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/max-consecutive-ones-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary array we may turn at most `k` zeros into ones. Return the length of the longest run of ones we can get.

## Idea

Flipping zeros inside a block turns it into all ones, so the question becomes: what is the longest subarray that contains at most `k` zeros? That property only gets harder to keep as the window grows, so a sliding window works: extend on the right, and shrink from the left whenever the window holds more than `k` zeros.

## Steps

1. Keep `left = 0` and a counter `zeros` of zeros in the window.
2. For each `right`, add `nums[right]` to the window (count it if it is 0).
3. While `zeros > k`, move `left` forward, uncounting a zero when one leaves.
4. Record `right - left + 1` as a candidate answer.

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1).
