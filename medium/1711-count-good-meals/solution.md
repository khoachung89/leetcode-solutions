# 1711. Count Good Meals

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/count-good-meals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the pairs of different items (by index) whose two values add up to a power of two. The count can be large, so return it modulo `10^9 + 7`.

## Idea

Checking every pair is O(n^2), too slow for `10^5` items. Turn it around, as in Two Sum: for an item `x`, a good partner must equal `2^p - x` for some power `2^p`. Values are at most `2^20`, so a sum is at most `2^21`, which leaves only 22 candidate powers (`2^0` to `2^21`).

Walk the array once with a hash map of how many times each value has appeared so far. For each item, add the counts of the 22 possible partners, then record the item. Looking only at earlier items counts each pair exactly once and never pairs an item with itself, while equal values at different indexes still pair up.

Take the remainder at the end (or as you go); C# keeps the running total in a `long`.

## Steps

1. Keep a map `seen` from value to count.
2. For each item `x`, for each `p` in `0..21`, add `seen[2^p - x]` to the total.
3. Increment `seen[x]`.
4. Return the total modulo `10^9 + 7`.

## Complexity

- **Time:** O(22 · n).
- **Space:** O(n) for the map.
