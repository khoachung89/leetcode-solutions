# 3404. Count Special Subsequences

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-special-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index quadruples `p < q < r < s`, with at least one index between each pair of neighbours (gaps of at least 2), such that `nums[p] · nums[r] == nums[q] · nums[s]`.

## Idea

Rewrite the condition as `nums[p] / nums[q] == nums[s] / nums[r]`. Now the left pair `(p, q)` and the right pair `(r, s)` are separated: each side is a ratio, and we count matching ratios. Store a ratio exactly as a reduced fraction (divide both parts by their gcd) so there are no floating-point issues.

Sweep `r` from left to right. A pair `(p, q)` is usable for `r` when `q <= r - 2` and `p <= q - 2`. When `r` advances by one, exactly one new `q = r - 2` becomes legal, so we add the ratios of all `(p, q)` with that `q` to a hash map. Then every `s >= r + 2` looks up its ratio `nums[s] / nums[r]` in the map. Each pair is added once and each `(r, s)` is looked up once.

## Steps

1. `ratios` is an empty map from a reduced fraction to a count.
2. For `r` from 4 to `n - 3`:
   - with `q = r - 2`, for each `p <= q - 2`, add the reduced `nums[p] / nums[q]`;
   - for each `s >= r + 2`, add the count stored for the reduced `nums[s] / nums[r]`.
3. Return the sum.

## Complexity

- **Time:** O(n² · log V), quadratic pairs with a gcd each (V is the largest value).
- **Space:** O(n²) in the worst case for the map, far less in practice since values are at most 1000.

The count can exceed 32 bits, so C# returns `long`.
