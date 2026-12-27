# 2839. Check if Strings Can be Made Equal With Operations I

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two 4-letter strings are given. In the first one we may repeatedly swap two characters that sit exactly two places apart. Decide whether the first string can be turned into the second.

## Idea

A swap at distance 2 only exchanges index 0 with 2, or index 1 with 3. So the even slots `{0, 2}` and the odd slots `{1, 3}` are two independent pairs, and each pair can be in either order. The strings can be matched exactly when each pair of `s1` holds the same two letters as the matching pair of `s2`, in either order.

## Steps

1. Compare the pair `(s1[0], s1[2])` with `(s2[0], s2[2])`: equal as-is or after swapping.
2. Do the same for `(s1[1], s1[3])` and `(s2[1], s2[3])`.
3. Return true only when both pairs match.

## Complexity

- **Time:** O(1), the strings have fixed length 4.
- **Space:** O(1).
