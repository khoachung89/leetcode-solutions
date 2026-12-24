# 1707. Maximum XOR With an Element From Array

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Trie · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of non-negative integers and queries `[x, m]`, answer each query with the largest `x XOR v` over the array elements `v <= m`, or `-1` when no element is at most `m`.

## Idea

Without the limit this is the classic maximum-XOR trick: store the numbers in a binary trie (top bit first) and walk it greedily, at each bit taking the branch with the opposite bit of `x` when it exists, because a 1 in a higher bit beats any combination of lower bits.

The limit `m` changes the set of allowed numbers per query. Answering the queries **offline** removes that problem: sort the numbers, sort the queries by `m`, and before answering a query insert every number `<= m` that is not in the trie yet. The trie then holds exactly the allowed numbers, and it only ever grows, so each number is inserted once. If nothing has been inserted, the answer is `-1`.

Values are below `2^30`, so 30 bits per number suffice. The trie is stored in flat arrays (at most `30 · n + 1` nodes) to keep it fast.

## Steps

1. Sort `nums`; sort query indexes by their limit `m`.
2. For each query in that order, insert into the trie every remaining number `<= m`.
3. If the trie is empty, the answer is `-1`.
4. Otherwise walk from bit 29 down: prefer the child with the opposite bit of `x` (and set that result bit), else take the other child.
5. Store the answer at the query's original index.

## Complexity

- **Time:** O((n + q) · 30 + n log n + q log q).
- **Space:** O(30 · n) for the trie.
