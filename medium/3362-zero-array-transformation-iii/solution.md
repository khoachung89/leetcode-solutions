# 3362. Zero Array Transformation III

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/zero-array-transformation-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query is a range that may lower each index inside it by at most 1. Remove as many queries as possible while the remaining ones can still turn the array into all zeros; return how many can be removed, or `-1` if even all of them are not enough.

## Idea

Equivalently, keep as few queries as possible. Sweep the indexes from left to right. Whenever index `i` is not yet covered enough, we must keep some query that contains `i` and has not been kept yet. Among those, the best choice is the one whose range reaches farthest right: everything to the left is already settled, and a longer reach can only help later indexes. So keep all queries that have started (left end `<= i`) in a max-heap by right end, and pop from it while the coverage at `i` is short. If the heap's best right end is already left of `i`, nothing can cover `i` and the answer is `-1`. Coverage from kept queries is tracked with a difference array.

## Steps

1. Sort queries by left end.
2. For each `i`: apply `diff[i]`; push the right ends of queries starting at or before `i`; while coverage `< nums[i]`, pop the farthest right end `r` (fail if the heap is empty or `r < i`), add 1 to coverage and -1 at `diff[r + 1]`, and count it as kept.
3. Return `queries - kept`.

## Complexity

- **Time:** O((n + q) log q).
- **Space:** O(n + q).
