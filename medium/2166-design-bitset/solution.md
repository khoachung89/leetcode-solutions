# 2166. Design Bitset

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Design · [Problem on LeetCode](https://leetcode.com/problems/design-bitset/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a fixed-size bit container that can set or clear one bit, invert every bit, tell whether all or any bits are set, count the set bits, and print itself as a string.

## Idea

Inverting all bits one by one costs O(size) per call, which is too slow when `flip` is called many times. Instead keep a single `flipped` flag: the real value of bit `i` is `stored[i] XOR flipped`, so a flip only toggles the flag. Keep a running count of real ones as well; a flip turns it into `size - ones`. Every query except `toString` then answers in O(1).

## Steps

1. Store an array of `size` bits (all 0), `flipped = 0` and `ones = 0`.
2. `fix(i)`: if the real bit `stored[i] ^ flipped` is 0, toggle `stored[i]` and add one to `ones`.
3. `unfix(i)`: if the real bit is 1, toggle `stored[i]` and subtract one from `ones`.
4. `flip()`: toggle `flipped` and set `ones = size - ones`.
5. `all()` is `ones == size`, `one()` is `ones > 0`, `count()` is `ones`.
6. `toString()`: write `stored[i] ^ flipped` for every position.

## Complexity

- **Time:** O(1) for every operation except `toString`, which is O(size).
- **Space:** O(size) for the stored bits.
