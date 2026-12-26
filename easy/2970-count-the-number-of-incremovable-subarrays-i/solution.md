# 2970. Count the Number of Incremovable Subarrays I

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Binary Search, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty contiguous pieces you could cut out of the array so that whatever is left (possibly nothing) is strictly increasing.

## Idea

The input is tiny, so trying every cut and checking the rest in O(n) would pass (O(n^3)). The linear method used here is the same one needed for the hard version (2972).

Cutting `nums[l..r]` leaves a prefix `nums[0..l-1]` and a suffix `nums[r+1..]`. Both must be strictly increasing on their own, and the last kept prefix value must be smaller than the first kept suffix value.

- Let `i` be the end of the longest increasing prefix. If it is the whole array, every one of the `n(n+1)/2` subarrays works.
- With an empty suffix (`r = n-1`), any `l` in `0..i+1` works: `i + 2` choices.
- Then walk the suffix start `j` leftwards while the suffix stays increasing. For each `j`, pull `i` back until `nums[i] < nums[j]`; the valid `l` are `0..i+1`, adding `i + 2`. Since `nums[j]` only shrinks as `j` moves left, `i` only moves left too.

## Steps

1. Find `i`, the last index of the increasing prefix; return `n(n+1)/2` if `i == n-1`.
2. `total = i + 2`.
3. For `j = n-1, n-2, ...`: move `i` left while `i >= 0` and `nums[i] >= nums[j]`; add `i + 2`; stop once `nums[j-1] >= nums[j]`.
4. Return `total`.

## Complexity

- **Time:** O(n), both pointers only move left.
- **Space:** O(1).
