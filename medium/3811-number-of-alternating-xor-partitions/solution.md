# 3811. Number of Alternating XOR Partitions

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-alternating-xor-partitions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into consecutive blocks so that the XOR of the blocks goes `target1, target2, target1, ...` starting with `target1`. Count such cuttings modulo 1e9+7.

## Idea

Work with prefix XORs `P[0] = 0, P[j] = nums[0] ^ ... ^ nums[j-1]`. A block covering positions `i .. j-1` has XOR `P[i] ^ P[j]`, so "the block ending at `j` has XOR `t`" means "the block started at a cut `i` with `P[i] = P[j] ^ t`".

Let `end1[j]` be the number of ways to cut the prefix of length `j` so that its last block has XOR `target1`, and `end2[j]` the same with `target2`. A `target1` block follows either a `target2` block or nothing (the start), and a `target2` block always follows a `target1` block:

- `end1[j] = sum over i < j with P[i] = P[j] ^ target1 of (end2[i] + [i == 0])`
- `end2[j] = sum over i < j with P[i] = P[j] ^ target2 of end1[i]`

The sums are grouped by the value of `P[i]`, so two hash maps keyed by prefix XOR hold them: `ways1[p]` adds up `end1[i]` and `ways2[p]` adds up `end2[i]` (plus 1 for the empty prefix, `p = 0`). Each step is then two lookups and two updates. The answer is `end1[n] + end2[n]`, since the last block may have either target.

## Steps

1. `ways1 = {}`, `ways2 = {0: 1}`, `prefix = 0`.
2. For each `x`: `prefix ^= x`; `end1 = ways2[prefix ^ target1]`; `end2 = ways1[prefix ^ target2]`.
3. Add `end1` to `ways1[prefix]` and `end2` to `ways2[prefix]` (after the lookups, so a block is never empty).
4. Return `(end1 + end2) mod 1e9+7` for the full array.

## Complexity

- **Time:** O(n) with O(1) average map operations.
- **Space:** O(n) for the maps.
