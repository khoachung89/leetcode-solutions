# 31. Next Permutation

**Difficulty:** Medium · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/next-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange an array of numbers, in place, into the arrangement that comes right after it in dictionary (lexicographic) order. If it is already the last arrangement, wrap around to the first one, i.e. sort it ascending.

## Idea

Think of the array as a number we want to increase by the smallest possible step. Changes further right are smaller, so we want to change as far right as possible.

- A suffix that is **non-increasing** (like `5 3 1`) is already its own largest arrangement; nothing inside it can be increased.
- So find the rightmost position `i` with `nums[i] < nums[i + 1]`, the "pivot" just before that suffix. That is the place we must bump up.
- Replace `nums[i]` with the **smallest value in the suffix that is larger than it**. Because the suffix is descending, that is the rightmost such value.
- After the swap the suffix is still descending; reversing it makes it ascending, which is the smallest possible tail.

Example: `1 3 5 4 2` → pivot `3` → swap with `4` → `1 4 5 3 2` → reverse tail → `1 4 2 3 5`.

## Steps

1. Scan from the right for the first `i` with `nums[i] < nums[i + 1]`.
2. If such an `i` exists, scan from the right for the first `j` with `nums[j] > nums[i]` and swap them.
3. Reverse `nums[i + 1 ..]`. (If no pivot was found, `i = -1` and this reverses the whole array, giving the first permutation.)

Using `>=` and `<=` in the scans handles duplicates such as `[1, 1, 5]` and `[2, 2, 2]`.

## Complexity

- **Time:** O(n), each scan and the reverse are linear.
- **Space:** O(1).
