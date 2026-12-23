# 440. K-th Smallest in Lexicographical Order

**Difficulty:** Hard · **Tags:** Trie · [Problem on LeetCode](https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Sort the numbers `1..n` as strings (dictionary order) and return the `k`-th one. `n` can be up to 10^9, so listing them is not an option.

## Idea

Dictionary order is a preorder walk of a trie whose root has children 1..9 and where every number `x` has children `10x .. 10x+9` (those that are `<= n`). We can count the size of any subtree without building it: level by level, the numbers with prefix `p` fill the ranges `[p, p]`, `[10p, 10p+9]`, `[100p, 100p+99]`, ..., each clipped at `n`. With that count we walk like a skip list: if the whole subtree of `cur` fits in the remaining `k`, skip it and go to the next sibling `cur + 1`; otherwise the answer is inside it, so step down to the first child `10 * cur`.

## Steps

1. `cur = 1`, `k -= 1` (we are on the first number).
2. While `k > 0`: compute `size` of the subtree under `cur`.
3. If `size <= k`: `k -= size`, `cur += 1`. Otherwise `k -= 1`, `cur *= 10`.
4. Return `cur`.

Range ends grow past 32 bits, so C# counts in `long`.

## Complexity

- **Time:** O(log² n): at most about 10 · log n moves, each counting over log n levels.
- **Space:** O(1).
