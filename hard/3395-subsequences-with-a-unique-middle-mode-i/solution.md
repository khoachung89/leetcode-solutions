# 3395. Subsequences with a Unique Middle Mode I

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subsequences of length 5 whose middle (third) element is the only value occurring the most times in that subsequence. Return the count modulo 10^9 + 7. The array has at most 1000 elements.

## Idea

Fix the middle index `i` with value `v`. We choose 2 indexes before `i` and 2 after. Let `a` and `b` be how many of those carry the value `v` (left and right). The total count of `v` is `1 + a + b`:

- `1 + a + b >= 3`: the other values fill at most 2 slots, so `v` is the unique mode. Count with plain binomials: `C(lv, a) C(L - lv, 2 - a) C(rv, b) C(R - rv, 2 - b)`, where `L`, `R` are the side sizes and `lv`, `rv` the counts of `v` on each side.
- `1 + a + b == 1`: four other values against one `v`: never a unique mode.
- `1 + a + b == 2`: the other three picks must have three different values (any repeat would tie with `v`).

For the last case take `a = 1, b = 0` (the other is symmetric): pick one `v` on the left (`lv` ways), one non-`v` element `x` on the left, and a pair of non-`v` elements on the right with two different values, neither equal to `x`. With `mr` non-`v` elements on the right and `q_u` of them equal to `u`:

- pairs with different values: `P = C(mr, 2) - sum over u != v of C(q_u, 2)`;
- those pairs that use value `u`: `q_u (mr - q_u)`.

So the count is `lv * (ml * P - sum over u != v of p_u q_u (mr - q_u))`, where `p_u` counts `u` on the left and `ml` is the number of non-`v` elements on the left. Keep running counters for both sides as `i` moves.

## Steps

1. Keep counters of the values to the left and to the right of `i`.
2. Add the "`v` at least three times" terms.
3. Add the two "`v` exactly twice" terms with the inclusion-exclusion above.
4. Move `nums[i]` from the right counter to the left one.

## Complexity

- **Time:** O(n · d) with `d` distinct values, at most O(n²).
- **Space:** O(d).
