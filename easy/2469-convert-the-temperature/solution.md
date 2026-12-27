# 2469. Convert the Temperature

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/convert-the-temperature/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Convert a Celsius temperature to Kelvin and to Fahrenheit, returning both.

## Idea

Both scales are linear in Celsius. Kelvin only moves the zero point: `K = C + 273.15`. Fahrenheit also changes the size of a degree: `F = C * 1.80 + 32.00`. Answers are compared with a small tolerance, so ordinary floating point is fine.

## Steps

1. Return `[celsius + 273.15, celsius * 1.8 + 32]`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
