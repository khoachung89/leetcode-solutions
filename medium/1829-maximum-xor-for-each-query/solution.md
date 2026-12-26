# 1829. Maximum XOR for Each Query

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-for-each-query/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For the whole array, then for the array with its last element removed, and so on, pick a number `k` below `2^maximumBit` that makes the XOR of the current elements with `k` as large as possible, and report each chosen `k`.

## Idea

Let `t` be the XOR of the current elements; every element is below `2^maximumBit`, so `t` is too. The largest value reachable with a `k` of `maximumBit` bits is all ones, `2^maximumBit - 1`, and it is reached by `k = t XOR mask`, which flips each bit of `t`. Removing the last element is undone in O(1) by XOR-ing it again, because `a ^ a = 0`.

## Steps

1. `mask = 2^maximumBit - 1`; `t` = XOR of all elements.
2. Walk the array from the end. Record `t ^ mask`, then `t ^= nums[i]` to remove that element.
3. Return the recorded values in the order produced.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
