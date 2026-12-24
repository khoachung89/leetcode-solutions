# 3435. Frequencies of Shortest Supersequences

**Difficulty:** Hard · **Tags:** Array, String, Bit Manipulation, Graph Theory, Topological Sort, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/frequencies-of-shortest-supersequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every word has two letters, and at most 16 different letters appear. Consider the shortest strings that contain every word as a subsequence. Return the letter-count arrays of these strings, each distinct count array once, in any order.

## Idea

A word `"xy"` asks for some `x` before some `y`; read it as an edge `x -> y` in a graph on the letters (`"xx"` is a self-loop).

- No letter is ever needed more than twice: if a letter appears both at the very start and at the very end, every edge touching it is satisfied.
- Let `S` be the letters used once. Each word between two letters of `S` fixes their relative order, so `S` must induce an acyclic graph (no self-loops either). Conversely, if `S` is acyclic, write the doubled letters, then `S` in topological order, then the doubled letters again: every word is covered.

So the length is `2 * (#letters) - |S|`, and the shortest supersequences correspond exactly to the **largest** acyclic sets `S`. Each such set gives a different count array (1 for letters in `S`, 2 for the others).

With at most 16 letters, test all `2^16` subsets with a bitmask DP: a set is acyclic if it has a letter with no outgoing edge inside the set (a sink, which can go last) and the set without that letter is acyclic.

## Steps

1. Map the letters to `0..m-1` and build `out[u]`, the bitmask of letters that must follow `u`.
2. `dag[0] = true`; for each mask, `dag[mask]` is true if some `v` in mask has `out[v] & mask == 0` and `dag[mask without v]`.
3. Find the largest popcount among acyclic masks; for each acyclic mask of that size, output counts 1 inside the mask and 2 for the other letters.

## Complexity

- **Time:** O(2^m * m), with `m <= 16`.
- **Space:** O(2^m).
