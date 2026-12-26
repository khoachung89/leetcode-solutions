# 2928. Distribute Candies Among Children I

**Difficulty:** Easy · **Tags:** Math, Combinatorics, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/distribute-candies-among-children-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to hand `n` identical candies to three distinguishable children so that nobody receives more than `limit` candies (receiving none is allowed).

## Idea

The inputs here are small enough to loop over the first two children's shares and check the third, but a closed formula is just as short and also solves the harder version, 2929.

Without the cap, splitting `m` candies among three children is "stars and bars": `C(m + 2, 2) = (m + 2)(m + 1) / 2` ways. To respect the cap, use inclusion-exclusion over the children who get **more** than `limit`. If a given child is over the cap, hand them `limit + 1` candies first and split the remaining `n - (limit + 1)` freely. So, with `over = limit + 1` and `ways(m) = 0` for negative `m`:

`answer = ways(n) - 3·ways(n - over) + 3·ways(n - 2·over) - ways(n - 3·over)`.

The coefficients 1, 3, 3, 1 count how many ways to choose 0, 1, 2 or 3 children to be over the cap.

## Steps

1. Define `ways(m) = (m + 2)(m + 1) / 2` for `m >= 0`, else 0.
2. Set `over = limit + 1`.
3. Return `ways(n) - 3·ways(n - over) + 3·ways(n - 2·over) - ways(n - 3·over)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
