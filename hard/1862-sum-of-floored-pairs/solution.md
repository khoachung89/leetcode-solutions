# 1862. Sum of Floored Pairs

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Counting, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-floored-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every ordered pair of positions `(i, j)` in a positive array (including `i == j`), take the integer part of `nums[i] / nums[j]`, and return the sum of all these values modulo 10^9 + 7.

## Idea

Checking all pairs is O(n^2), too slow for 10^5 numbers. Turn it around: fix the divisor `d` and group the numerators by the value of the quotient. Every `x` in the block `[k*d, (k+1)*d - 1]` gives quotient `k`, so the block contributes `k * (how many numbers fall in it)`, and a prefix count over the values answers "how many numbers fall in a range" in O(1).

For divisor `d` there are `max / d` blocks. Summed over all distinct divisors this is at most `max * (1 + 1/2 + 1/3 + ...)`, the harmonic series, about `max * ln(max)`. Equal divisors are handled together by multiplying by how many times `d` occurs.

## Steps

1. Let `top = max(nums)`. Build `count[v]` and the prefix counts `prefix[v]` (numbers `<= v`).
2. For each `d` with `count[d] > 0`, for `k = 1, 2, ...` while `k * d <= top`:
   - the block is `[k*d, min((k+1)*d - 1, top)]`;
   - add `count[d] * k * (numbers in the block)` to the total, modulo 10^9 + 7.
3. Return the total. Quotient 0 (numerator smaller than `d`) adds nothing, so blocks start at `k = 1`.

## Complexity

- **Time:** O(n + M log M), where M is the largest value.
- **Space:** O(M) for the counts.
