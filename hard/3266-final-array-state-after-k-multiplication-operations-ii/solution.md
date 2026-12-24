# 3266. Final Array State After K Multiplication Operations II

**Difficulty:** Hard · **Tags:** Array, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same operation as part I (multiply the leftmost minimum by `multiplier`, `k` times), but `k` can reach one billion and the values grow huge, so the final values are returned modulo `10^9 + 7`.

## Idea

Simulating a billion steps is impossible, but the process settles into a pattern quickly. Let `mx` be the original maximum. As long as the current minimum times `multiplier` is still at most `mx`, simulate with a heap of `(value, index)`. Each element can be multiplied only about `log_multiplier(mx)` times before it passes that point, so this phase takes at most about `30 n` steps (and `multiplier = 1` changes nothing, so return at once).

After that phase every value `v` satisfies `min * multiplier > mx >= v`, so whichever element is multiplied becomes larger than every other element and goes to the back of the line. From then on the operations go **round-robin** in the sorted `(value, index)` order: with `k` steps left, every element gets `k / n` more multiplications, and the first `k % n` elements of that order get one extra. Fast modular exponentiation finishes the job.

Values during the first phase stay below `mx * multiplier <= 10^15`, which fits in 64 bits (and is exact as a JavaScript double); reduce modulo `10^9 + 7` before the final multiplication.

## Steps

1. If `multiplier == 1`, return `nums`.
2. Push all `(value, index)` into a min-heap; while `k > 0` and `top * multiplier <= mx`, pop, multiply, push, `k -= 1`.
3. Sort the heap's items; `full = k / n`, `extra = k % n`, `base = multiplier^full mod p`.
4. Item at position `pos` gets `value * base` (times one more `multiplier` if `pos < extra`), modulo `p`, written back at its index.

## Complexity

- **Time:** O(n log n * log(mx)) for the simulation, plus O(n log n + log k).
- **Space:** O(n).
