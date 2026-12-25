# 303. Range Sum Query - Immutable

**Difficulty:** Easy · **Tags:** Array, Design, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/range-sum-query-immutable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Wrap a fixed array in a class that answers many questions of the form "what is the sum of the elements between positions `left` and `right`, inclusive?".

## Idea

Since the array never changes, do the work once. Store `prefix[i]`, the sum of the first `i` elements. The sum of a range is then everything up to `right` minus everything before `left`: `prefix[right + 1] - prefix[left]`. Every query becomes two lookups and a subtraction.

## Steps

1. In the constructor build `prefix` of length `n + 1` with `prefix[0] = 0` and `prefix[i + 1] = prefix[i] + nums[i]`.
2. `sumRange(left, right)` returns `prefix[right + 1] - prefix[left]`.

The extra leading zero removes the special case `left == 0`.

## Complexity

- **Time:** O(n) to build, O(1) per query.
- **Space:** O(n) for the prefix array.
