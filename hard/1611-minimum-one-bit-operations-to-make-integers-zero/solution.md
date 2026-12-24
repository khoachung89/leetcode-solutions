# 1611. Minimum One Bit Operations to Make Integers Zero

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Bit Manipulation, Recursion, Memoization · [Problem on LeetCode](https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two moves are allowed on the binary form of `n`: flip the lowest bit, or flip bit `i` when bit `i - 1` is 1 and every bit below `i - 1` is 0. Find the fewest moves that turn `n` into 0.

## Idea

From any number, the first move is always possible and the second is possible for exactly one bit position (the one just above the lowest set bit), except at 0. Each move is undone by repeating it, so the numbers form one long path rather than a branching graph, and the minimum number of moves is the distance along that path.

That path is the reflected binary Gray code: 0, 1, 3, 2, 6, 7, 5, 4, ... Consecutive Gray codes differ in one bit, and alternately the change is the lowest bit (move 1) or the bit just above the lowest set bit (move 2), which are exactly the two allowed moves. So the answer is the position of `n` in the Gray code sequence. Gray code `g(k) = k ^ (k >> 1)`; inverting it gives `k = n ^ (n >> 1) ^ (n >> 2) ^ ...`, a prefix XOR of the bits from the top down.

The same result comes from a recursion: clearing a lone top bit `2^k` takes `2^(k+1) - 1` moves, and `f(n) = (2^(k+1) - 1) - f(n ^ 2^k)` for the highest set bit `2^k`. Unrolling it gives the XOR formula.

## Steps

1. `ans = 0`.
2. While `n > 0`: `ans ^= n`, then `n >>= 1`.
3. Return `ans`.

## Complexity

- **Time:** O(log n), one step per bit.
- **Space:** O(1).

For `n` up to 10^9 the answer stays below 2^31, so 32-bit integers are enough.
