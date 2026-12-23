# 726. Number of Atoms

**Difficulty:** Hard · **Tags:** Hash Table, String, Stack, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-atoms/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a chemical formula with element names, counts and nested parentheses with multipliers, return each element with its total count, elements in sorted order and counts of 1 left out.

## Idea

Parentheses nest, so a stack fits: opening a group pushes a fresh counter, and closing it pops that counter, multiplies every count by the number after `)` and adds the result into the counter below. An element name is an uppercase letter followed by lowercase letters, and a missing number means 1.

## Steps

1. Start with a stack holding one empty counter.
2. On `(` push a new counter.
3. On `)` read the multiplier (default 1), pop the top counter and add each count times the multiplier into the new top.
4. Otherwise read an element name and its count and add it to the top counter.
5. At the end, sort the element names (by character code) and write each name followed by its count when the count is above 1.

## Complexity

- **Time:** O(n · d + m log m) where d is the nesting depth and m the number of distinct elements (each `)` merges a counter of at most m entries)
- **Space:** O(n)
