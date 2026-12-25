# 3282. Reach End of Array With Max Score

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/reach-end-of-array-with-max-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start at index 0 and only jump forward until you land on the last index. A jump from `i` to `j` earns `(j - i) * nums[i]`. Find the largest total you can earn.

## Idea

A jump from `i` to `j` is the same as `j - i` unit steps that are all paid at the rate `nums[i]`. So every unit step `t -> t + 1` is paid by the value at the index you last jumped from, which is some index `<= t`. The best possible rate for that step is the maximum of `nums[0..t]`, and it is achievable: jump only when you meet a new prefix maximum (the next strictly larger value). The answer is therefore the sum of the prefix maximum over `t = 0 .. n - 2`.

## Steps

1. `best = 0`, `total = 0`.
2. For every index `t` except the last: `best = max(best, nums[t])`, `total += best`.
3. Return `total` (64-bit).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
