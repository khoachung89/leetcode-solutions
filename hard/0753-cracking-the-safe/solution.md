# 753. Cracking the Safe

**Difficulty:** Hard · **Tags:** String, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Eulerian Graph · [Problem on LeetCode](https://leetcode.com/problems/cracking-the-safe/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A safe opens as soon as the last `n` digits typed (digits `0 .. k-1`) match its code. Return a shortest string that, typed in full, is guaranteed to open it, i.e. contains every possible `n`-digit code as a window.

## Idea

There are `k^n` codes and a string of length `L` has `L - n + 1` windows, so the answer has at least `k^n + n - 1` characters, and that bound is reached only if every window is a different code. Such a string is a de Bruijn sequence.

Build a graph whose nodes are the `k^(n-1)` strings of `n - 1` digits. From node `u`, typing digit `d` leads to the node made of the last `n - 1` digits of `u + d`; that edge *is* the code `u + d`. Every code is exactly one edge, and every node has `k` edges in and `k` out, so the graph has an Euler circuit: a walk that uses each edge once. Start the string with the start node's digits and append the digit of every edge on the walk.

Hierholzer's algorithm finds the circuit: walk along unused edges until stuck, then back up, writing each edge's digit as you leave it; the digits come out in reverse order. Doing it with an explicit stack avoids deep recursion.

## Steps

1. Number the nodes `0 .. k^(n-1) - 1` (base-`k` value of the digits); edge `d` from `u` goes to `(u * k + d) mod k^(n-1)`.
2. Keep `next[u]`, the next unused digit of node `u`. Push `(0, none)` on a stack.
3. While the stack is not empty: if the top node has an unused digit `e`, take it and push `(target, e)`; otherwise pop it and record its digit (if any).
4. Reverse the recorded digits and prefix `n - 1` zeros.

## Complexity

- **Time:** O(k^n): every edge is pushed and popped once.
- **Space:** O(k^n) for the stack and the answer.
