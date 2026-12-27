# 2760. Longest Even Odd Subarray With Threshold

**Difficulty:** Easy · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest contiguous piece of the array that starts with an even value, switches parity at every step, and contains no value above `threshold`. Return its length (0 if none exists).

## Idea

Track `cur`, the length of the longest valid piece that ends at the current index. Whether we can extend depends only on the previous element: a value over the threshold kills every piece; a parity switch extends a running piece; otherwise the current value can only begin a new piece, which needs it to be even. Any valid piece that ends here is a suffix of the running one, so the maximum of `cur` over the walk is the answer.

## Steps

1. Set `best = cur = 0`.
2. For each `x` at index `i`:
   - `x > threshold`: `cur = 0`;
   - else if `cur > 0` and `x` has a different parity from `nums[i-1]`: `cur += 1`;
   - else if `x` is even: `cur = 1`;
   - else `cur = 0`.
3. Update `best` with `cur`; return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
