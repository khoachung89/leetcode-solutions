# 3845. Maximum Subarray XOR with Bounded Range

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Trie, Queue, Sliding Window, Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Among subarrays whose largest and smallest elements differ by at most `k`, find the largest XOR of all elements of the subarray.

## Idea
Two classic tools combine.
- **Valid windows:** if a subarray is valid, so is every subarray inside it. So for each right end `r` there is a smallest valid left end `L(r)`, and `L` never decreases. Two monotonic deques (max and min) maintain it.
- **Max XOR:** with prefix XORs `P`, the subarray `[l..r]` has XOR `P[r+1] ^ P[l]`. For a fixed `r` we need the best `P[l]` with `L(r) <= l <= r`, which is the "maximum XOR pair" query on a binary trie. Because the set of allowed `l` is a sliding window, each trie node stores a count so prefixes can be removed when the left end moves.

## Steps
1. Compute prefix XORs.
2. For each `r`: push `r` into both deques, insert `P[r]` into the trie.
3. While `max - min > k`, remove `P[left]` from the trie, advance `left` and drop stale deque heads.
4. Query the trie for the best partner of `P[r+1]`, walking greedily toward the opposite bit through nodes with a positive count; keep the maximum.

## Complexity
- **Time:** O(n * 15).
- **Space:** O(n * 15) trie nodes.
