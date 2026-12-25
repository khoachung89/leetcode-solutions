# 3021. Alice and Bob Playing Flower Game

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/alice-and-bob-playing-flower-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two piles of flowers (`x` in one, `y` in the other) are picked one at a time, Alice first, and whoever takes the last flower wins. Count the pairs with `1 <= x <= n` and `1 <= y <= m` for which Alice wins.

## Idea

Each turn removes exactly one flower, so the game lasts `x + y` turns no matter what anyone chooses. Alice makes the odd-numbered turns, so she takes the last flower exactly when `x + y` is odd, which means one of `x`, `y` is odd and the other even.

Counting: `odd(n) * even(m) + even(n) * odd(m)`, with `odd(k) = ceil(k / 2)` and `even(k) = floor(k / 2)`. This always equals `floor(n * m / 2)`: if either side has an even count, exactly half the pairs have odd sum; if both are odd, there is one more even-sum pair than odd-sum pairs.

## Steps

1. Return `n * m // 2` (in 64-bit, since `n * m` can reach 10^10).

## Complexity

- **Time:** O(1).
- **Space:** O(1).
