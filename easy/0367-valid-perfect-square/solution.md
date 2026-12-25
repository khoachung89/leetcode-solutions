# 367. Valid Perfect Square

**Difficulty:** Easy · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/valid-perfect-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tell whether a positive integer is the square of some integer, without calling a built-in square root.

## Idea

The function `r -> r²` is increasing for positive `r`, so we can binary-search for an `r` with `r² == num`. The search range is small: the input fits in a signed 32-bit integer, so any root is at most 46340. Capping the upper end there also keeps `mid * mid` inside 32 bits, so no language overflows.

## Steps

1. Set `lo = 1` and `hi = min(num, 46340)`.
2. While `lo <= hi`, take `mid` and compare `mid * mid` with `num`.
3. Equal: return true. Smaller: move `lo` up past `mid`. Larger: move `hi` below `mid`.
4. If the range empties, no integer root exists: return false.

## Complexity

- **Time:** O(log num), at most about 16 iterations.
- **Space:** O(1).
