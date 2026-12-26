# 189. Rotate Array

**Difficulty:** Medium · **Tags:** Array, Math, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/rotate-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Shift every element of an array `k` places to the right, wrapping the ones that fall off the end around to the front. Change the array in place; nothing is returned.

## Idea

After a right rotation by `k`, the last `k` elements come first, followed by the first `n - k`, each block keeping its internal order. Reversing the whole array already puts the two blocks in the right places, but each block is now backwards. Reversing each block on its own fixes that. Three reversals, each done with two pointers swapping from the ends, need no extra array.

Since rotating by `n` changes nothing, first reduce `k` to `k mod n`.

## Steps

1. `k = k mod n`.
2. Reverse the whole array.
3. Reverse the first `k` elements.
4. Reverse the remaining `n - k` elements.

Example `[1,2,3,4,5,6,7]`, `k = 3`: reverse all → `[7,6,5,4,3,2,1]`; reverse first 3 → `[5,6,7,4,3,2,1]`; reverse the rest → `[5,6,7,1,2,3,4]`.

## Complexity

- **Time:** O(n); each element is swapped at most twice.
- **Space:** O(1).
