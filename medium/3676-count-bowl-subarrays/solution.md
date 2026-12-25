# 3676. Count Bowl Subarrays

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/count-bowl-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The values are distinct. Count the subarrays of length at least 3 whose two end values are both larger than every value strictly inside the subarray.

## Idea

A bowl is a pair of indexes `l < r` (at least two apart) such that everything between them is smaller than both ends, i.e. `l` and `r` "see" each other over the lower values in between. This is the same pair structure a monotonic decreasing stack produces. While scanning `r` left to right:

- every index popped because its value is smaller than `nums[r]` sees `r` (all values between them are smaller than the popped value, which is smaller than `nums[r]`);
- after popping, the index left on top is the nearest larger value to the left of `r`, and it also sees `r`.

Any other `l` is blocked by something in between, so these are all the pairs. Count those with `r - l >= 2`.

## Steps

1. Keep a stack of indexes whose values decrease from bottom to top.
2. For each `r`: pop indexes with smaller values, counting each popped `l` with `r - l >= 2`.
3. If the stack is not empty and `r - top >= 2`, count one more.
4. Push `r`.

## Complexity

- **Time:** O(n), each index is pushed and popped once.
- **Space:** O(n) for the stack.
