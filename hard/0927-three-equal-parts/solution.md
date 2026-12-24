# 927. Three Equal Parts

**Difficulty:** Hard · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/three-equal-parts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of 0s and 1s must be cut into three non-empty consecutive pieces that, read as binary numbers (leading zeros allowed), have the same value. Return the two cut positions `[i, j]` (first piece ends at `i`, third piece starts at `j`), or `[-1, -1]` if impossible.

## Idea

Equal values mean equal numbers of `1`s, so the total count of ones must split into three equal shares `k`; otherwise the answer is impossible. If there are no ones at all, every piece is zero and any cut works (we return `[0, n-1]`).

Leading zeros do not matter, so each piece's value starts at its first `1`: the 1st, the `(k+1)`th and the `(2k+1)`th one of the array. The third piece runs to the end of the array, so it fixes the whole bit pattern, **including its trailing zeros**. Put three pointers on those three starting `1`s and advance them together while all three bits agree. If the third pointer reaches the end, the first two pieces matched that pattern exactly; the first piece ends just before pointer 1 and the third starts at pointer 2. Any mismatch means no cut works, because the pattern of the last piece cannot change.

## Steps

1. Count ones. If not divisible by 3, return `[-1, -1]`; if zero, return `[0, n-1]`.
2. Find the indices of the 1st, `(k+1)`th and `(2k+1)`th ones: `p1, p2, p3`.
3. While `p3 < n` and `arr[p1] == arr[p2] == arr[p3]`, advance all three.
4. If `p3 == n`, return `[p1 - 1, p2]`; otherwise `[-1, -1]`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
