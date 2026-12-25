# 2382. Maximum Segment Sum After Removals

**Difficulty:** Hard · **Tags:** Array, Union-Find, Prefix Sum, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/maximum-segment-sum-after-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Positive numbers sit in an array, and positions are deleted one by one in a given order. After each deletion, report the largest sum of a maximal run of positions that are still present (0 once nothing is left).

## Idea

Deleting splits segments, and tracking the maximum through splits needs an ordered structure. Running time backwards turns every deletion into an insertion, and insertions only ever *merge* segments, which is exactly what union-find does well. Since all values are positive, the best segment sum can only grow while we add positions back, so a single running maximum is enough. The answer for deletion `i` is the maximum just before we put position `removeQueries[i]` back.

## Steps

1. Start with every position absent, `best = 0`.
2. For `i` from `n - 1` down to 0: record `answer[i] = best`; then activate `p = removeQueries[i]` with segment sum `nums[p]`.
3. If the left neighbour or right neighbour is active, union with it, adding the segment sums at the new root.
4. Update `best` with the sum of the segment that now contains `p`.
5. Return `answer`. Sums can exceed 32 bits, so use 64-bit integers.

## Complexity

- **Time:** O(n α(n)).
- **Space:** O(n).
