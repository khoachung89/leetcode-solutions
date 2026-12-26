# 932. Beautiful Array

**Difficulty:** Medium · **Tags:** Array, Math, Divide and Conquer · [Problem on LeetCode](https://leetcode.com/problems/beautiful-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Produce an ordering of `1..n` in which no value is the average of two values placed on either side of it (no `i < k < j` with `2 * a[k] = a[i] + a[j]`). Any such ordering counts.

## Idea

Two facts make a divide and conquer construction work:

1. **Mixing parities is safe.** If all odd numbers come first and all even numbers after, a triple that crosses the border has `a[i]` odd and `a[j]` even, so `a[i] + a[j]` is odd and can never equal `2 * a[k]`. Only triples inside one half can break the rule.
2. **Affine maps keep beauty.** If `a` is beautiful, so is `x -> 2x - 1` applied to every item, and `x -> 2x`: the equation `2 * a[k] = a[i] + a[j]` holds after the map exactly when it held before.

So a beautiful order of the odd numbers up to `n` is `2x - 1` over a beautiful order of `1..ceil(n/2)`, the even numbers come from `2x` over `1..floor(n/2)`, and the concatenation is beautiful. Bottom-up: start with `[1]` and repeatedly map it to "odds then evens", dropping values above `n` (removing items from a beautiful array keeps it beautiful).

## Steps

1. `res = [1]`.
2. While `len(res) < n`: `res = [2x - 1 for x in res if 2x - 1 <= n] + [2x for x in res if 2x <= n]`.
3. Return `res`.

## Complexity

- **Time:** O(n log n): about log n rounds, each O(n) (the sizes double).
- **Space:** O(n).
