# 2815. Max Pair Sum in an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/max-pair-sum-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all pairs of different positions whose numbers share the same largest digit, return the biggest sum of the two numbers, or `-1` if no such pair exists.

## Idea

The largest digit is one of only ten values, so it works as a bucket key. Scan the array; for each number, find its largest digit `d`. If bucket `d` already holds a number, pairing the current number with the biggest one stored there is the best pair that ends here, so update the answer. Then keep the larger of the two in the bucket. One pass and ten slots are enough.

## Steps

1. `best[0..9] = -1`, `answer = -1`.
2. For each `v`: `d` = largest digit of `v`; if `best[d] >= 0`, `answer = max(answer, best[d] + v)`; `best[d] = max(best[d], v)`.
3. Return `answer`.

## Complexity

- **Time:** O(n log V), reading the digits of each number.
- **Space:** O(1), ten slots.
