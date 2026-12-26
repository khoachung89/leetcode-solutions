# 3069. Distribute Elements Into Two Arrays I

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Simulation · [Problem on LeetCode](https://leetcode.com/problems/distribute-elements-into-two-arrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the array into two lists by a fixed rule (the next value goes after the list whose last element is larger, the first list winning only when its last element is strictly larger) and return the two lists joined.

## Idea

The rule depends only on the two last elements, so a direct simulation is all that is needed.

## Steps

1. Start `arr1` with the first value and `arr2` with the second.
2. For each later value, append it to `arr1` if `arr1`'s last element is larger than `arr2`'s, otherwise to `arr2`.
3. Return `arr1` followed by `arr2`.

## Complexity

- **Time:** O(n)
- **Space:** O(n) for the result
