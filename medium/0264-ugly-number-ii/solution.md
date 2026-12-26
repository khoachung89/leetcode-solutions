# 264. Ugly Number II

**Difficulty:** Medium · **Tags:** Hash Table, Math, Dynamic Programming, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/ugly-number-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Numbers whose only prime factors are 2, 3 and 5 (with `1` included) form an increasing sequence. Return the `n`-th number of that sequence.

## Idea

Every such number except `1` is an earlier one times 2, 3 or 5. So the sequence is the sorted merge of three sequences: the list itself times 2, times 3, and times 5. We build the list in order and keep one pointer into it per factor: pointer `i2` marks the smallest element whose double has not been used yet, and the same for `i3` and `i5`. The next number is the smallest of the three candidates. Every pointer whose candidate equals that minimum moves forward, which removes duplicates such as `6 = 2·3 = 3·2`.

A min-heap with a "seen" set also works, but costs O(n log n) and more memory.

## Steps

1. `ugly[0] = 1`; set `i2 = i3 = i5 = 0`.
2. For `k = 1 .. n-1`:
   - candidates `c2 = ugly[i2]*2`, `c3 = ugly[i3]*3`, `c5 = ugly[i5]*5`;
   - `ugly[k] = min(c2, c3, c5)`;
   - advance each pointer whose candidate equals `ugly[k]`.
3. Return `ugly[n-1]`.

The C# version stores the list as `long`: a candidate can exceed `int.MaxValue` near the upper limit of `n` even though the answer fits in an `int`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the list.
