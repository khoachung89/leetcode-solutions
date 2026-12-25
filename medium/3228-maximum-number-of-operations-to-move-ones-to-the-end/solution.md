# 3228. Maximum Number of Operations to Move Ones to the End

**Difficulty:** Medium · **Tags:** String, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary string, one operation takes a `1` that has a `0` right after it and slides it right until it hits another `1` or the end. Find the largest number of operations that can be performed.

## Idea

One operation carries a `1` across exactly one block of consecutive zeros: the `1` slides until it meets the next `1` (or the end), which is right after that block. So a `1` can cross each zero block to its right at most once, and the answer is at most the sum, over zero blocks, of the number of ones to the left of the block. That bound is reachable: handle the zero blocks from left to right. When block `k` is processed, all ones to its left are packed right in front of it; move the one nearest the block first, then the next, and so on, so each of them crosses the block in its own operation. A zero block starts at a `0` whose left neighbour is `1` (leading zeros have no ones before them and never count).

## Steps

1. Scan the string keeping `ones`, the count of 1s so far.
2. At every `0` whose left neighbour is `1` (the start of a zero block that has ones before it), add `ones` to the answer.
3. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
