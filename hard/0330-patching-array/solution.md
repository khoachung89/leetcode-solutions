# 330. Patching Array

**Difficulty:** Hard · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/patching-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sorted array of positive integers and a number `n`, add as few numbers as possible so that every value from 1 to `n` can be written as the sum of some elements of the array. Return how many numbers must be added.

## Idea

Keep `miss`: the smallest value we **cannot** make yet, meaning every value in `[1, miss)` is reachable. Start with `miss = 1`.

- If the next array element `x` satisfies `x <= miss`, adding it to each reachable sum makes `[1, miss + x)` reachable. Use it.
- Otherwise (`x > miss` or no elements left), nothing available can produce `miss`, so we must add a number. Adding `miss` itself is the best choice: it is the largest number that still closes the gap, and it extends the reach to `[1, 2 · miss)`.

Each patch at least doubles `miss`, so there are only O(log n) patches. `miss` can pass the 32-bit limit just before the loop ends, so C# keeps it in a `long`.

## Steps

1. `miss = 1`, `i = 0`, `patches = 0`.
2. While `miss <= n`:
   - if `i < len(nums)` and `nums[i] <= miss`: `miss += nums[i]`, `i += 1`;
   - else: `miss += miss`, `patches += 1`.
3. Return `patches`.

## Complexity

- **Time:** O(len(nums) + log n).
- **Space:** O(1).
