# 3767. Maximize Points After Choosing K Tasks

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every task is done with technique 1 or technique 2, each giving its own points, and at least `k` tasks must use technique 1. Return the most points possible.

## Idea

Start from all tasks on technique 2 and look at the gain `t1 - t2` of moving each task to technique 1. A move with a positive gain is always worth it. The `k` forced moves should be the ones with the largest gains, since any other choice can be swapped for a larger gain without hurting. So sort the gains in decreasing order, take the first `k` unconditionally and any later ones that are still positive.

## Steps

1. Sum `technique2` as the base score.
2. Compute the gains `technique1[i] - technique2[i]` and sort them in decreasing order.
3. Add the gain at position `i` if `i < k` or the gain is positive.
4. Return the total (64-bit).

## Complexity

- **Time:** O(n log n)
- **Space:** O(n)
