# 982. Triples with Bitwise AND Equal To Zero

**Difficulty:** Hard · **Tags:** Array, Hash Table, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ordered index triples `(i, j, k)` (indices may repeat) for which `nums[i] & nums[j] & nums[k]` is 0. Values fit in 16 bits and the array has up to 1000 elements.

## Idea

Trying all triples is O(n³) = 10⁹, too slow. Split the work instead:

1. **Pairs first.** There are only 2¹⁶ possible values of `nums[i] & nums[j]`, so count them: `pair[m]` = number of ordered pairs whose AND is `m` (O(n²) = 10⁶).
2. **Third element.** For a fixed `m`, we need the number of `k` with `nums[k] & m == 0`. That condition means `nums[k]` uses only bits outside `m`, i.e. `nums[k]` is a submask of `FULL ^ m`. So precompute `sub[s]` = how many array values are submasks of `s`. This is the classic *sum over subsets* DP: start with the counts of each value, then for every bit add `sub[mask without that bit]` into `sub[mask]` for each mask that has the bit (16 · 2¹⁶ steps).
3. The answer is the sum of `pair[m] · sub[FULL ^ m]` over all `m`.

The total stays below `1000³ = 10⁹`, so it fits in a 32-bit signed integer.

## Steps

1. Fill `pair` with a double loop over the array.
2. Fill `sub` with the value counts, then run the sum-over-subsets pass over the 16 bits.
3. Return `Σ pair[m] · sub[FULL ^ m]`.

## Complexity

- **Time:** O(n² + B · 2^B) with B = 16, about 2 · 10⁶ basic steps.
- **Space:** O(2^B) for the two tables.
