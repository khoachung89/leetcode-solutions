# 3911. K-th Smallest Remaining Even Integer in Subarray Queries

**Difficulty:** Hard · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The array is strictly increasing. Each query picks a subarray `nums[l..r]` and a number `k`: from the positive even numbers `2, 4, 6, ...` delete those that occur in the subarray, and report the `k`-th smallest one left.

## Idea
Odd values in the subarray change nothing, and dividing by 2 maps the even numbers to `1, 2, 3, ...`. So each query is "the `k`-th positive integer missing from a set of removed halves". Because `nums` is sorted, the halves of its even values form one sorted list, and the even values of `nums[l..r]` are a contiguous slice `halves[a..b)` of it, where `a` and `b` come from a prefix count of even values.

In a sorted list of distinct positive integers, the number of integers missing before the `j`-th element is `halves[a + j] - (j + 1)`, and this grows with `j`. Binary search for the first `j` where it reaches `k`: then exactly `j` removed values lie below the answer, so the answer (in halves) is `k + j`, and the real answer is `2 * (k + j)` (at most about 2·10^9, which still fits a 32-bit signed integer).

## Steps
1. Build `halves` (each even value divided by 2, in index order) and `before[i]` = number of even values in `nums[0..i-1]`.
2. For a query: `a = before[l]`, `b = before[r + 1]`.
3. Binary search the smallest `j` in `[0, b - a]` with `halves[a + j] - (j + 1) >= k` (use `b - a` if none).
4. Answer `2 * (k + j)`.

## Complexity
- **Time:** O(n + q log n).
- **Space:** O(n).
