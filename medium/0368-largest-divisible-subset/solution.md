# 368. Largest Divisible Subset

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/largest-divisible-subset/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a set of distinct positive integers, pick as many as possible so that for any two picked numbers, the larger is a multiple of the smaller. Return any one largest such group.

## Idea

After sorting, a valid group is a chain `a1 | a2 | a3 | ...` where each element divides the next. Divisibility is transitive: if `a | b` and `b | c` then `a | c`. So to extend a chain that ends at `b` with a larger `c`, we only need to check `c % b == 0`; every earlier member of the chain then divides `c` automatically.

That makes it the same shape as the longest increasing subsequence: `size[i]` = length of the longest chain ending at `nums[i]`, taken over every earlier `j` whose value divides `nums[i]`. Remember the `j` that gave the best length so the chain can be rebuilt.

## Steps

1. Sort the numbers ascending.
2. For each `i`, start with `size[i] = 1`, `prev[i] = -1`. For each `j < i` with `nums[i] % nums[j] == 0`, take `size[j] + 1` if it is larger and set `prev[i] = j`.
3. Track the index `best` with the largest `size`.
4. Walk `prev` back from `best` to collect the chain, then reverse it into ascending order.

## Complexity

- **Time:** O(n²) for the double loop (sorting is O(n log n)).
- **Space:** O(n) for `size` and `prev`.
