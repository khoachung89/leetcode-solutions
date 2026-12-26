# 698. Partition to K Equal Sum Subsets

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array (at most 16 numbers) can be split into `k` groups with the same sum, using every number exactly once.

## Idea

Each group must sum to `target = total / k` (if `total` is not divisible, the answer is no). Fill the buckets one at a time: the state is just *which numbers have been placed*, a bitmask. Given the set, the fill of the current bucket is fixed: `sum(set) % target`. So `fill[mask]` stores that value, or -1 if the set cannot be reached by filling buckets in order without overflowing. From a reachable mask we may add any unused number that fits in the remaining room; when a bucket becomes exactly full, the fill wraps to 0 and the next bucket starts. The answer is yes when the full mask is reachable.

Sorting the numbers lets the inner loop stop at the first number that does not fit.

## Steps

1. Check `total % k == 0` and that the largest number is at most `target`.
2. Sort; `fill[0] = 0`, every other mask -1.
3. For each reachable mask in increasing order, for each unused `nums[i]` that fits in `target - fill[mask]`, set `fill[mask | 1 << i] = (fill[mask] + nums[i]) % target` if not set yet.
4. Return whether `fill[full] == 0`.

## Complexity

- **Time:** O(n · 2^n).
- **Space:** O(2^n).
