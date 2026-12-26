# 1103. Distribute Candies to People

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/distribute-candies-to-people/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People stand in a circle and receive handouts of 1, 2, 3, ... candies in turn, going round again and again; the last handout is whatever is left. Report how many candies each person ends up with.

## Idea

The handouts grow by one each time, so after `k` handouts we have given away `k(k+1)/2` candies. That means the number of handouts is only about `sqrt(2 * candies)` (under 45,000 for a billion candies), so simply replaying them is fast. Each handout is `min(next size, candies left)`, and person `i mod n` receives handout `i`.

A closed form exists (count the full rounds with a square root, then add arithmetic series per person), but it is easy to get off by one and gains nothing at these limits.

## Steps

1. `result` of size `n`, all zero; `give = 1`, index `i = 0`.
2. While candies remain: `amount = min(give, candies)`, add it to `result[i % n]`, subtract it from `candies`, increase `give` and `i`.
3. Return `result`.

## Complexity

- **Time:** O(sqrt(candies) + n).
- **Space:** O(n) for the answer.
