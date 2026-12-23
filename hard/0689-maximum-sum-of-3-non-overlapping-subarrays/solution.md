# 689. Maximum Sum of 3 Non-Overlapping Subarrays

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick three disjoint subarrays, each of length `k`, with the largest total sum, and return their start indices. Among equally good choices return the lexicographically smallest list of starts.

## Idea

First turn the array into window sums `w[i]` (sum of the length-`k` window starting at `i`). Now fix the **middle** window at `j`. The left window must start at `≤ j - k` and the right one at `≥ j + k`, and each should simply be the best window on its side. Precompute `left[i]` = index of the best window in `w[0..i]` and `right[i]` = index of the best window in `w[i..]`. Then one pass over `j` tries every middle window in O(1).

Ties: `left` updates only on a strictly larger sum (keeps the earliest index); `right` updates on `>=` while scanning from the right (also keeps the earliest index); the outer loop over `j` updates on a strictly larger total. Together these give the lexicographically smallest answer.

## Steps

1. Compute `w` with a sliding window.
2. Build `left` from the left and `right` from the right as above.
3. For `j` from `k` to `len(w) - k - 1`, evaluate `w[left[j-k]] + w[j] + w[right[j+k]]` and keep the best triple.
4. Return the best triple.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for `w`, `left` and `right`.
