# 2401. Longest Nice Subarray

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-nice-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest contiguous stretch of the array in which every pair of elements has a bitwise AND of zero, so no bit is set in two different elements of the stretch.

## Idea

If no two elements share a bit, the bits of the window are disjoint, so the OR of the window already tells exactly which bits are taken. A new element fits when `used & x == 0`. When it does not fit, shrink from the left: because the bits are disjoint, XOR removes the leftmost element's bits from `used` exactly. Each bit can be owned by at most one element, so a nice window never holds more than about 30 elements.

## Steps

1. Keep `used` (OR of the window), `left`, and the best length.
2. For each `x` at `right`: while `used & x != 0`, XOR out `nums[left]` and move `left` right.
3. Add `x` with `used |= x` and update the best length with `right - left + 1`.

## Complexity

- **Time:** O(n), each element enters and leaves the window once.
- **Space:** O(1).
