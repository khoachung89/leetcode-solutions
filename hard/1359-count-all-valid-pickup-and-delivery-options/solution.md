# 1359. Count All Valid Pickup and Delivery Options

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` orders, each with a pickup event and a delivery event. Count the orderings of all `2n` events in which every order's delivery comes after its own pickup, modulo 10^9 + 7.

## Idea

Build the sequence one order at a time. Suppose a valid sequence for the first `i - 1` orders is fixed; it has `2i - 2` events and therefore `2i - 1` places to insert something. Placing order `i` means choosing 2 of the `2i` final positions for its pickup and delivery, with the pickup in the earlier one: `C(2i, 2) = i(2i - 1)` ways. Every valid sequence for `i` orders arises exactly once this way, so

`f(i) = f(i - 1) * i * (2i - 1)`, with `f(1) = 1`.

Another view: of the `(2n)!` orderings, each order has its two events the right way round in exactly half of them, giving `(2n)! / 2^n`, which is the same product.

## Steps

1. `ans = 1`.
2. For `i` from 2 to `n`: `ans = ans * i * (2i - 1) mod (10^9 + 7)`.
3. Return `ans`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
