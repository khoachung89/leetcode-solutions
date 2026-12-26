# 1589. Maximum Sum Obtained of Any Permutation

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each request is an inclusive index range `[start, end]` whose sum is added to a total. We may reorder `nums` freely before the requests are answered; return the largest possible total modulo `10^9 + 7`.

## Idea

Swap the order of summation: the total equals the sum over indexes `i` of `nums[i] × freq[i]`, where `freq[i]` is how many requests cover `i`. The requests fix the frequencies; we only choose which number sits at which index. By the rearrangement inequality, the sum of products is largest when the largest number goes to the most frequent index, the second largest to the second most frequent, and so on. So sort both lists and multiply them pairwise.

Counting `freq` naively costs O(total range length). A difference array does it in O(n + q): add 1 at `start`, subtract 1 at `end + 1`, then take running sums.

## Steps

1. Build `diff` of size `n + 1`; for each request do `diff[start] += 1`, `diff[end + 1] -= 1`.
2. Prefix-sum `diff` to get `freq[i]` for every index.
3. Sort `nums` and `freq` ascending.
4. Sum `nums[i] * freq[i]` modulo `10^9 + 7` (use 64-bit products in C#).

## Complexity

- **Time:** O(n log n + q) for the sorts and the request pass.
- **Space:** O(n) for the difference array and frequencies.
