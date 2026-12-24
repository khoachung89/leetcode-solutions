# 3806. Maximum Bitwise AND After Increment Operations

**Difficulty:** Hard · **Tags:** Array, Greedy, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

With at most `k` single-step increments spread over the array, make the bitwise AND of some `m` chosen elements as large as possible, and return that AND.

## Idea

**Greedy over bits.** A higher bit is worth more than all lower bits together, so decide bits from the top: try to add the current bit to the answer built so far, and keep it if some `m` elements can be raised to contain every bit of this candidate within the budget. Once a bit is kept it never needs to be given up, because any answer without it is smaller than any answer with it.

**Testing a candidate `want`.** The AND of the chosen elements contains `want` exactly when each chosen element contains `want` as a sub-mask. Elements are independent, so compute for each `x` the cheapest cost to reach some `y >= x` with `y & want == want`, then take the `m` smallest costs and compare their sum with `k`.

**Smallest `y >= x` that contains `want`.** If `x` already contains it, the cost is 0. Otherwise let `h` be the highest bit of `want` that `x` is missing. Above `h`, `x` already has all the bits `want` needs, so `y` can keep them; at bit `h`, `y` must switch a 0 into a 1, which makes it larger than `x` regardless of the lower bits; so below `h` it should hold as little as possible, namely just the bits of `want`:

`y = (x with bits 0..h cleared) | (1 << h) | (want & ((1 << h) - 1))`.

Turning on a higher zero bit of `x` would only give a bigger `y`, so this is the minimum.

Final values never exceed `max(nums) + k <= 2·10⁹ < 2³¹`, so trying bits 30 down to 0 is enough.

## Steps

1. `answer = 0`.
2. For `bit` from 30 down to 0: `want = answer | (1 << bit)`.
3. For every `x`, compute the cost `y - x` with the formula above (0 if `x` already contains `want`).
4. Sort the costs; if the sum of the `m` smallest is at most `k`, set `answer = want`.
5. Return `answer`.

## Complexity

- **Time:** O(31 · n log n) (sorting per bit; a selection algorithm would make it O(31 · n)).
- **Space:** O(n).
