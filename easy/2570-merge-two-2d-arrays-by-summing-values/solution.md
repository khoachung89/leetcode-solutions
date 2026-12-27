# 2570. Merge Two 2D Arrays by Summing Values

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each input is a list of `[id, value]` pairs sorted by id with unique ids. Combine them into one id-sorted list where an id that appears in both lists gets the sum of its two values.

## Idea
Both lists are already sorted by id, so this is the merge step of merge sort: walk both with a pointer, take the smaller id, and when the ids are equal emit one pair with the summed value and advance both pointers.

## Steps
1. Set `i = j = 0`.
2. While either list has items left: if the first list's id is smaller (or the second list is done), emit it and advance `i`; if the second's is smaller (or the first is done), emit it and advance `j`; otherwise emit `[id, v1 + v2]` and advance both.
3. Return the merged list.

## Complexity
- **Time:** O(n + m).
- **Space:** O(1) besides the output.
