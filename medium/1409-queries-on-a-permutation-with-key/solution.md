# 1409. Queries on a Permutation With Key

**Difficulty:** Medium · **Tags:** Array, Binary Indexed Tree, Simulation, Sqrt Decomposition · [Problem on LeetCode](https://leetcode.com/problems/queries-on-a-permutation-with-key/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start from the list `1..m`. For each query value, report its current index in the list and then move it to the front. Return the reported indexes.

## Idea

A direct simulation (find the index, remove, insert at the front) costs O(m) per query, which is fine for the given limits but does not scale. The faster view: the index of a value is the number of values that sit before it. Give every value a *slot* on a line, and keep a Fenwick tree that marks occupied slots; the index is then a prefix count.

Moving a value to the front means giving it a brand new slot to the left of everything. Reserve `n` empty slots (one per query) in front of the initial values: value `v` starts at slot `n + v`, and the k-th query sends its value to slot `n - k`. Each query is one prefix query plus two point updates.

## Steps

1. Build a Fenwick tree of size `n + m`; put value `v` at slot `n + v` and mark it.
2. Let `front = n`.
3. For each query `q`: answer `prefix(pos[q]) - 1`; unmark `pos[q]`; set `pos[q] = front`, mark it, and decrease `front`.
4. Return the answers.

## Complexity

- **Time:** O((n + m) log(n + m)).
- **Space:** O(n + m).
