# 238. Product of Array Except Self

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/product-of-array-except-self/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an array whose entry `i` is the product of every input value except the one at index `i`, in linear time and without using division.

## Idea

The product of "everything except `i`" splits into two independent pieces: the product of the values **left** of `i` and the product of the values **right** of `i`. Both can be accumulated in one sweep each:

- sweeping left to right, a running `prefix` holds the product of everything before `i`;
- sweeping right to left, a running `suffix` holds the product of everything after `i`.

Writing the prefix into the output array first and then multiplying the suffix into it avoids any extra arrays. Division would fail on zeros anyway; this approach handles one or several zeros with no special case.

## Steps

1. Create `answer` of length `n`.
2. Left to right with `prefix = 1`: set `answer[i] = prefix`, then `prefix *= nums[i]`.
3. Right to left with `suffix = 1`: `answer[i] *= suffix`, then `suffix *= nums[i]`.
4. Return `answer`.

In JavaScript, a product like `0 * -3` is `-0`; the solution normalises it to `0` before returning.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1) extra besides the output array.
