# 2778. Sum of Squares of Special Elements

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-squares-of-special-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using 1-based positions, an element is special when its position divides the array's length. Return the sum of the squares of the special elements.

## Idea

Just test every position `i` from 1 to `n` for `n % i == 0` and add the square of the element there. Mind the shift between the 1-based position and the 0-based array index.

## Steps

1. `total = 0`.
2. For `i` from 1 to `n`: if `n % i == 0`, add `nums[i - 1]^2`.
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
