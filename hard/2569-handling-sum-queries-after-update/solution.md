# 2569. Handling Sum Queries After Update

**Difficulty:** Hard · **Tags:** Array, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/handling-sum-queries-after-update/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
We hold a 0/1 array and a number array. Three kinds of queries arrive: invert every bit in a range of the first array, add `p` times the first array's value to every position of the second array, and report the sum of the second array. Return the reported sums in order.

## Idea
We never need the individual values of `nums2`, only its total. A type-2 query adds `p` to `nums2[i]` exactly where `nums1[i] = 1`, so the total grows by `p * (number of ones in nums1)`. The whole problem therefore reduces to keeping the count of ones in `nums1` under range flips, which is a classic segment tree with a lazy "flip" flag: flipping a segment of length `len` with `c` ones leaves `len - c` ones.

## Steps
1. Build a segment tree over `nums1` storing the number of ones per segment.
2. Keep `total = sum(nums2)` in a 64-bit integer.
3. Type 1 `[1, l, r]`: flip the range with lazy propagation (a fully covered node becomes `len - ones` and toggles its flag; push the flag down before descending).
4. Type 2 `[2, p, 0]`: `total += p * ones(root)`.
5. Type 3: append `total` to the answer.

## Complexity
- **Time:** O(n + q log n).
- **Space:** O(n) for the tree.

JavaScript and TypeScript keep the total in a regular number, as LeetCode's JS signature returns numbers; it is exact while the total stays below 2^53.
