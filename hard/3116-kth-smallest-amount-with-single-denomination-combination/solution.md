# 3116. Kth Smallest Amount With Single Denomination Combination

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Bit Manipulation, Combinatorics, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each coin value may be used any number of times, but one amount may only use a single denomination. So the reachable amounts are the positive multiples of any coin. Return the `k`-th smallest distinct reachable amount.

## Idea

`k` can be two billion, so the amounts cannot be listed. Instead ask the monotone question "how many reachable amounts are at most `x`?" and binary search for the smallest `x` where the answer reaches `k`.

Counting is a union of sets of multiples: multiples of `c` up to `x` number `x / c`, and the multiples of several coins at once are the multiples of their least common multiple. Inclusion-exclusion over the at most 2^15 non-empty subsets gives the exact count: add `x / lcm` for odd-sized subsets and subtract it for even-sized ones. Subset LCMs are built incrementally from the subset without its lowest bit. An LCM larger than the search bound contributes 0 for every `x` we test, so it is capped and dropped, which also keeps the numbers small.

## Steps

1. Upper bound `hi = min(coins) * k` (that coin alone gives `k` amounts up to there).
2. For each mask, compute `lcm[mask] = lcm(lcm[mask without lowest bit], coin)`, capping at `hi + 1`; keep `(lcm, sign)` when it is at most `hi`.
3. `count(x) = Σ sign * floor(x / lcm)`.
4. Binary search on `[1, hi]` for the smallest `x` with `count(x) >= k`.

## Complexity

- **Time:** O(2^m · log(min(coins) · k)), with `m <= 15` coins.
- **Space:** O(2^m).
