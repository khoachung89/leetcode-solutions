# 421. Maximum XOR of Two Numbers in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation, Trie · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all pairs of numbers in a non-negative integer array (a number may pair with itself), find the largest value of `a XOR b`.

## Idea

A high bit is worth more than all lower bits together, so build the answer greedily from the top bit down. Suppose the best answer's top bits are known to be `best`. Can the next bit also be 1? Look only at each number's top bits (its prefix under a mask). We want two prefixes `a`, `b` with `a ^ b == candidate`, which is the same as `b == a ^ candidate`. With all prefixes in a hash set, this is the Two Sum check with XOR instead of addition.

## Steps

1. Start with `best = 0`, `mask = 0`.
2. For each bit from 30 down to 0: add the bit to `mask`, collect `x & mask` for every `x` into a set.
3. Let `candidate = best | (1 << bit)`. If some prefix `p` has `p ^ candidate` in the set, set `best = candidate`.
4. Return `best`.

A binary trie gives the same O(31·n) bound: insert every number, then for each number walk the trie taking the opposite bit whenever possible.

## Complexity

- **Time:** O(31 · n).
- **Space:** O(n) for the prefix set.
