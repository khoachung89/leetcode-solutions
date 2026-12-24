# 2813. Maximum Elegance of a K-Length Subsequence

**Difficulty:** Hard · **Tags:** Array, Hash Table, Stack, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each item has a profit and a category. Pick exactly `k` items; their elegance is the sum of their profits plus the square of the number of distinct categories among them. Return the largest elegance possible.

## Idea

Order does not matter, so sort by profit, highest first. Start with the `k` most profitable items; that maximises the profit part for its distinct count. Any better answer must have more distinct categories, and the only way to get one more is to bring in the best remaining item of a category not yet present and drop a chosen item whose category is still covered by another chosen item (a "duplicate"). Dropping the cheapest such duplicate loses the least profit. Because items are taken in descending order, duplicates were recorded in descending order, so a stack gives the cheapest one on top. Walk the remaining items once, make each such swap, and keep the best elegance seen. Items of a category already present are skipped, and the walk ends when no duplicates remain.

## Steps

1. Sort items by profit, descending.
2. Take the first `k`: add profits, mark categories, push the profit onto a stack when the category was already marked.
3. Record `total + distinct^2`.
4. For each later item: stop if the stack is empty; skip if its category is marked; otherwise `total += profit - stack.pop()`, mark the category and update the best.

## Complexity

- **Time:** O(n log n) for sorting; the scan is O(n).
- **Space:** O(n) for the set and stack.
