# 15. 3Sum

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/3sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every distinct group of three values from an integer array (taken from three different positions) that adds up to zero. Each value-triple may appear only once in the answer.

## Idea

Trying every triple is O(n³). If the array is sorted, fixing the first value `a` turns the rest into a two-sum problem on a sorted range: we need `b + c = -a`, and two pointers moving inward find all such pairs in linear time. Sorting also puts equal values next to each other, so skipping duplicates is just "if this value equals the previous one, move on".

## Steps

1. Sort the array.
2. For each index `i` (the anchor):
   - If `nums[i] > 0`, stop: everything to the right is positive too.
   - If `nums[i]` equals `nums[i - 1]`, skip it; that anchor was already handled.
3. Set `lo = i + 1`, `hi = n - 1` and loop while `lo < hi`:
   - Sum too small: move `lo` right. Too large: move `hi` left.
   - Sum is zero: record the triple, move both pointers, then keep moving `lo` past copies of the value just used.
4. Return the collected triples.

## Complexity

- **Time:** O(n²): O(n log n) to sort plus a linear two-pointer scan for each of the n anchors.
- **Space:** O(1) extra besides the output (sorting may use O(log n) or O(n) depending on the language).
