# 3377. Digit Operations to Make Two Integers Equal

**Difficulty:** Medium · **Tags:** Math, Graph Theory, Heap (Priority Queue), Number Theory, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn `n` into `m` (same number of digits) by repeatedly raising one digit (not a 9) or lowering one digit (not a 0), never passing through a prime. The cost is the sum of every value `n` takes, the start included; return the least cost or `-1`.

## Idea

Each value is a node of a graph and each digit change is an edge. The cost of a path is the sum of the values of the nodes on it, so moving into node `y` costs `y`: a shortest path problem with non-negative weights on the nodes, which Dijkstra handles by putting the weight on the edge entering `y` and starting the distance at `n` itself. Primes are removed from the graph by a sieve; if `n` or `m` is prime the answer is `-1` at once. We keep the digit width of `n`, so a leading digit may drop to 0 (the value then just has a leading zero).

## Steps

1. Sieve primes below `10^d`, where `d` is the number of digits of `n`.
2. If `n` or `m` is prime, return `-1`.
3. Run Dijkstra from `n` with `dist[n] = n`; from `x`, for every digit position `p`, try `x + 10^p` (digit < 9) and `x - 10^p` (digit > 0), skipping primes, with cost `dist[x] + y`.
4. Return `dist[m]` when it is popped, or `-1` if it is never reached.

## Complexity

- **Time:** O(V log V) with `V = 10^d <= 10^4` nodes and `2d` edges each.
- **Space:** O(V).
