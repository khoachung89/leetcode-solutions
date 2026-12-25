# 3984. Divisible Game

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/divisible-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Alice picks a divisor `k > 1` and a contiguous range of the array. Inside the range, multiples of `k` count for her and every other value counts against her. Among all choices, take the largest possible difference (breaking ties by the smallest `k`) and return that difference times `k`, modulo 10^9 + 7.

## Idea
For a fixed `k` this is a maximum subarray sum where each value is `+v` if `k` divides it and `-v` otherwise. Trying every `k` up to 10^6 with Kadane would cost 10^6 * n, too slow.

Two observations make it cheap:
- Only a `k` that divides at least one element can produce a positive score. If no element is a multiple, the best range is the single smallest element, a negative score. That only matters when every element is 1, and then `k = 2` wins the tie.
- When `k` has multiples, a best range starts and ends on a multiple (trimming a negative end only helps). Let `neg[i]` be minus the prefix sum and `D` the running sum of the multiples. Range `[p_i, p_j]` scores `neg[p_j + 1] - neg[p_i] + 2 * (D_j - D_{i-1})`, which splits into a part that depends only on the end and a part that depends only on the start. One pass over the multiples of `k`, keeping the best start so far, finds the best range.

The lists of multiples are built by enumerating the divisors of each element in `O(sqrt(v))`. Their total length is at most the sum of divisor counts (a few hundred per element), so the whole scan is fast. Visiting `k` in increasing order and replacing only on a strictly larger score gives the smallest `k` on ties.

## Steps
1. Build `neg`, the negated prefix sums.
2. For each index, enumerate the divisors `k > 1` of its value and append the index to `positions[k]`.
3. Start with `best = -min(nums)`, `bestK = 2`.
4. For each `k` in increasing order, scan `positions[k]`: update the best start `-neg[p] - 2 * D` before adding `nums[p]` to `D`, then the candidate `neg[p + 1] + 2 * D + bestStart`.
5. Keep the largest score; return `best * bestK mod 10^9 + 7`, made non-negative.

## Complexity
- **Time:** O(n * sqrt(max) + sum of divisor counts * log), about 10^6 steps.
- **Space:** O(sum of divisor counts) for the lists of multiples.
