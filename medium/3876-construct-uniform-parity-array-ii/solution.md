# 3876. Construct Uniform Parity Array II

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/construct-uniform-parity-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
As in 3875, each value of an array of distinct positive integers is either kept or replaced by itself minus another value of the array, but now the difference must be at least 1, so you may only subtract a **smaller** value. Can the result be all even or all odd?

## Idea
Subtracting flips parity exactly when the subtracted value is odd.
- **Target all even.** An odd value must subtract another odd value, and a smaller one. The smallest odd value has none, so this works only when there are no odd values at all (then keep everything).
- **Target all odd.** Odd values are kept. An even value must subtract a smaller odd value; the best candidate is the smallest odd value. So every even value must exceed the smallest odd value, which is the same as saying the overall minimum is odd.

Answer: `true` if all values are even, or if the minimum is odd. Checked against a brute force over all choices for small arrays.

## Steps
1. Scan once to learn whether all values are even and what the minimum is.
2. Return `allEven || min is odd`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
