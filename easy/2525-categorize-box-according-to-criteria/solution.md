# 2525. Categorize Box According to Criteria

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/categorize-box-according-to-criteria/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Label a box from its three dimensions and its mass. It is "bulky" when some dimension reaches `10^4` or the volume reaches `10^9`, and "heavy" when the mass reaches 100. Return `"Both"`, `"Bulky"`, `"Heavy"` or `"Neither"`.

## Idea

Compute the two conditions as booleans, then map the four combinations to the four labels. The only trap is overflow: three dimensions up to `10^5` give a volume up to `10^15`, so the product must be taken in 64 bits (in JavaScript a double holds it exactly).

## Steps

1. `bulky` = any dimension `>= 10^4`, or `length * width * height >= 10^9` (64-bit product).
2. `heavy` = `mass >= 100`.
3. Return `"Both"` if both, `"Bulky"` or `"Heavy"` if only one, else `"Neither"`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
