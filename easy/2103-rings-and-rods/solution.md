# 2103. Rings and Rods

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/rings-and-rods/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rings of three colours (red, green, blue) are dropped onto ten rods numbered 0 to 9. The input string lists them as colour-letter / rod-digit pairs. Count the rods that end up holding at least one ring of every colour.

## Idea

Only the set of colours on each rod matters, not how many rings. With three colours, that set fits in three bits: red = 1, green = 2, blue = 4. OR the bit of each ring into its rod's mask; a rod has all colours exactly when its mask is 7.

## Steps

1. Keep an array of ten masks, all 0.
2. Read the string two characters at a time: colour, then rod. OR the colour's bit into that rod's mask.
3. Count the masks equal to 7.

## Complexity

- **Time:** O(n) for the string of length n.
- **Space:** O(1): ten integers.
