# 1442. Count Triplets That Can Form Two Arrays of Equal XOR

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index triples `i < j <= k` for which the xor of `arr[i..j-1]` equals the xor of `arr[j..k]`.

## Idea

Two values are equal exactly when their xor is 0. So the condition says that the whole block `arr[i..k]` has xor 0, and that does not depend on `j` at all. With prefix xors `p[0] = 0`, `p[t] = arr[0] ^ ... ^ arr[t-1]`, the block `arr[i..k]` has xor `p[i] ^ p[k+1]`, which is 0 when `p[i] == p[k+1]`.

For each such pair of prefix indexes `a < t` (with `a = i`, `t = k + 1`), every `j` from `i + 1` to `k` works: `t - a - 1` triplets.

Summing `t - a - 1` over all earlier `a` with the same prefix value is `c * (t - 1) - (sum of those a)`, where `c` is how many there are. Keeping a count and an index sum per prefix value gives the answer in one pass.

## Steps

1. Start with prefix value 0 seen once at index 0 (count 1, index sum 0).
2. For `t = 1..n`, update the prefix xor with `arr[t-1]`.
3. Add `count[p] * (t - 1) - indexSum[p]` to the answer.
4. Record index `t` for value `p`: increase its count and add `t` to its index sum.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the two maps.
