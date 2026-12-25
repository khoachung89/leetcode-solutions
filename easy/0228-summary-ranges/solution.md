# 228. Summary Ranges

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/summary-ranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sorted array of distinct integers, describe it as the shortest list of ranges of consecutive values, written as `"a->b"` for a run, or `"a"` for a single value.

## Idea

Because the array is sorted and has no duplicates, each range is a maximal block of neighbours where every value is exactly one more than the one before. One scan finds each block: remember where it starts, walk forward while the next value is `current + 1`, then emit the block.

## Steps

1. Set `i = 0`.
2. While `i < n`: let `start = i`; while `nums[i + 1] == nums[i] + 1`, advance `i`.
3. Emit `"nums[start]"` if `start == i`, else `"nums[start]->nums[i]"`; then `i += 1`.
4. Return the list.

Checking `nums[i + 1] == nums[i] + 1` rather than `nums[i + 1] - nums[i] == 1` matters in fixed-width languages: the difference of `int.MinValue` and `int.MaxValue` overflows, while `nums[i] + 1` is safe because `nums[i]` is strictly below the next value.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
