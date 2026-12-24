# 3681. Maximum XOR of Subsequences

**Difficulty:** Hard · **Tags:** Array, Math, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-of-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two subsequences (either may be empty, and they may share positions), take the XOR of each, and maximise the XOR of those two results.

## Idea

`XOR(X) ^ XOR(Y)` cancels the shared positions, so it is the XOR of the symmetric difference of the two index sets. Any subset can be produced that way (take `Y` empty), so the task is really: the largest XOR of any subset of the array.

That is the classic linear-basis problem. Treat numbers as bit vectors over GF(2) and keep a basis in which `basis[b]` is the only vector whose highest set bit is `b`. Inserting a number reduces it by the basis vectors from the top bit down; if something survives, it becomes a new basis vector. The set of subset XORs equals the span of the basis. To get the maximum, start at 0 and go from the top bit down, XOR-ing in `basis[b]` whenever that makes the value larger; since `basis[b]` controls bit `b` and lower bits only, this greedy choice is optimal bit by bit.

## Steps

1. `basis = [0] * 31`.
2. For each `x`: for `b` from 30 down to 0, if bit `b` of `x` is set, either store `x` in an empty `basis[b]` and stop, or replace `x` with `x ^ basis[b]`.
3. `best = 0`; for `b` from 30 down to 0, if `best ^ basis[b] > best`, apply it.
4. Return `best`.

## Complexity

- **Time:** O(n · B), B = 31 bits.
- **Space:** O(B).
