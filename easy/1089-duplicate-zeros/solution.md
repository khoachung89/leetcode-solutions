# 1089. Duplicate Zeros

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/duplicate-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Modify a fixed-length array in place so that every zero is written twice, pushing later values to the right; values pushed past the end are lost.

## Idea

Each element moves right by the number of zeros at or before it (a zero's second copy lands at that shifted position, its first copy one place earlier). Copying left to right would overwrite values we still need, so copy **right to left**: the destination of `arr[i]` is never left of `i`, so every slot we write to has already been read. Destinations beyond the end are simply skipped.

## Steps

1. `zeros` = number of zeros in the whole array.
2. For `i` from the last index down to 0:
   - If `i + zeros < n`, write `arr[i]` there.
   - If `arr[i]` is zero, decrease `zeros` and, if `i + zeros < n`, write a zero there too (the first copy).
3. Nothing is returned; the array has been rewritten.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1) extra.
