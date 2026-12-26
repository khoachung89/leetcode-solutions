# 3184. Count Pairs That Form a Complete Day I

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` whose hours add up to a whole number of days, that is, a multiple of 24.

## Idea

Only remainders mod 24 matter: `a + b` is a multiple of 24 exactly when `a mod 24` and `b mod 24` add to 0 or 24. This is Two Sum with counting: walk the array, and for each value with remainder `r` add how many earlier values had remainder `(24 - r) mod 24`, then record `r`. The `mod 24` on the complement handles `r = 0`, which pairs with other zeros. The brute-force double loop also passes at this size, but the counting pass is O(n) and is what the follow-up version (3185) needs.

## Steps

1. `cnt[0..23] = 0`, `pairs = 0`.
2. For each `h`: `r = h % 24`, `pairs += cnt[(24 - r) % 24]`, `cnt[r] += 1`.
3. Return `pairs`.

## Complexity

- **Time:** O(n).
- **Space:** O(24) = O(1).
