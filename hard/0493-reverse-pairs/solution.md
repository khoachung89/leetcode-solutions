# 493. Reverse Pairs

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Problem on LeetCode](https://leetcode.com/problems/reverse-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` where `nums[i]` is more than twice `nums[j]`.

## Idea

This is inversion counting with a twisted comparison, and merge sort handles it. Every pair is either inside the left half, inside the right half, or crosses them. The first two are counted recursively. For crossing pairs, both halves are already sorted, so a pointer `j` into the right half only moves forward while `left[i] > 2 * right[j]`: for each `i`, the `j - mid` right elements passed so far all form pairs with it. Counting is done in a separate pass **before** the merge, because the merge uses the plain `<=` comparison.

## Steps

1. Copy the array (so the input is not reordered) and sort-count `[lo, hi)`.
2. Split at `mid`, count both halves recursively (this also sorts them).
3. Sweep `i` over the left half with a forward-only `j` over the right half; add `j - mid` for each `i`.
4. Merge the two halves into a buffer and copy back.
5. Return the total.

`2 * nums[j]` can overflow a 32-bit int, so C# multiplies as `long`; doubles in JS/TS and Python ints are exact.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the buffer and copy, plus O(log n) recursion.
