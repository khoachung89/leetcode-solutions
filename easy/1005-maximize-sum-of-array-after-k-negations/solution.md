# 1005. Maximize Sum Of Array After K Negations

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Exactly `k` times, pick an index (the same one may be picked again) and flip the sign of its value. Return the largest possible array sum afterwards.

## Idea

Flipping a negative value `x` gains `2|x|`, so the best flips go to the most negative values first. Once no negatives remain (or flips run out), extra flips come in pairs that cancel on one element; if one flip is left over it must cost something, and the cheapest choice is the element with the smallest absolute value, which after the first phase is simply the minimum of the array.

## Steps

1. Sort a copy of the array.
2. From the left, while `k > 0` and the value is negative, flip it and decrease `k`.
3. Sum the array.
4. If `k` is odd, subtract twice the current minimum.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
