# 1734. Decode XORed Permutation

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/decode-xored-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden permutation of `1..n` (with `n` odd) was turned into an array of the XORs of each pair of neighbours. Rebuild the permutation from that array.

## Idea

Once the first element is known, the rest follows: `perm[i + 1] = perm[i] ^ encoded[i]`. To find `perm[0]`, use two facts:

- The XOR of the whole permutation is the XOR of `1..n`, because it holds exactly those numbers.
- `encoded[1] ^ encoded[3] ^ encoded[5] ^ ...` equals `perm[1] ^ perm[2] ^ ... ^ perm[n-1]`, because the odd-indexed entries cover the neighbour pairs `(1,2), (3,4), ...` and, with `n` odd, these pairs tile everything after index 0 exactly once.

XOR the two together and everything except `perm[0]` cancels.

## Steps

1. `total = 1 ^ 2 ^ ... ^ n`, where `n = len(encoded) + 1`.
2. `rest = XOR of encoded[i]` for odd `i`.
3. `perm[0] = total ^ rest`.
4. For each `i`, `perm[i + 1] = perm[i] ^ encoded[i]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output, O(1) extra.
