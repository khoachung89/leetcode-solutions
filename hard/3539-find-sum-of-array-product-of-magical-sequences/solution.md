# 3539. Find Sum of Array Product of Magical Sequences

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Bit Manipulation, Combinatorics, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Consider every sequence of `m` indices into `nums` (repeats allowed, order matters). A sequence counts when the binary form of `2^seq[0] + ... + 2^seq[m-1]` has exactly `k` ones. Sum the products `nums[seq[0]] * ... * nums[seq[m-1]]` over all counting sequences, modulo `10^9 + 7`.

## Idea

Whether a sequence counts depends only on how many times each index appears, `c_0, c_1, ...`, not on the order. For fixed counts:

- the number of orderings is the multinomial `m! / (c_0! c_1! ...)`;
- every ordering has the same product `nums[0]^c_0 * nums[1]^c_1 * ...`;
- the sum `c_0 * 2^0 + c_1 * 2^1 + ...` is built like binary addition: process indices from low to high, keep the carry, and bit `i` of the result is `(carry + c_i) mod 2`.

So walk the indices in order and keep a DP over `(used, carry, bits)`: how many picks are used, the carry into the current bit, and how many ones were already produced. Its value is the sum of `prod(nums[i]^c_i / c_i!)` over the choices so far. Choosing `c` copies of index `i` moves to `(used + c, (carry + c) >> 1, bits + ((carry + c) & 1))` and multiplies by `nums[i]^c / c!`. After the last index the leftover carry still writes `popcount(carry)` ones. Multiply the final sum by `m!`.

The carry never exceeds `m`, and states with more than `k` ones are dropped at once.

## Steps

1. Precompute factorials up to `m` and their modular inverses.
2. Start from state `(0, 0, 0)` with value 1.
3. For each `nums[i]`, precompute `w[c] = nums[i]^c / c!` mod p and expand every state with every `c` from 0 to `m - used`.
4. Sum the states with `used == m` and `bits + popcount(carry) == k`, then multiply by `m!`.

## Complexity

- **Time:** O(n * m^3 * k) in the worst case (states `m * m * k`, up to `m` choices each); with `n <= 50`, `m <= 30` it runs fast, and many states are never reached.
- **Space:** O(m^2 * k) for one layer of the DP.
