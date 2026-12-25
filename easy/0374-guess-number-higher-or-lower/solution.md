# 374. Guess Number Higher or Lower

**Difficulty:** Easy · **Tags:** Binary Search, Interactive · [Problem on LeetCode](https://leetcode.com/problems/guess-number-higher-or-lower/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden number lies in `1..n`. A provided function `guess(num)` tells whether `num` is too high (`-1`), too low (`1`) or exactly right (`0`). Find the hidden number.

## Idea

Each call to `guess` splits the candidates into "below `num`", "`num` itself" and "above `num`", and tells us which part holds the answer. Asking about the middle of the remaining range throws away half of it every time, so binary search finds the number in at most about log2(n) + 1 calls (32 for the largest `n`), where trying `1, 2, 3, ...` could take two billion.

Unlike [278. First Bad Version](https://leetcode.com/problems/first-bad-version/), the answer here has three states, so we can stop as soon as `guess` returns `0` and both other branches can drop `mid`: the classic closed-range loop `while lo <= hi` with `hi = mid - 1` / `lo = mid + 1`.

Watch the sign convention: `-1` means *your guess* is higher than the pick, so the search continues to the left. Compute `mid` as `lo + (hi - lo) / 2`, because `lo + hi` overflows a 32-bit integer when `n` is close to `2^31 - 1`.

How each language gets `guess` follows LeetCode: a module global in Python and in JavaScript/TypeScript (TypeScript declares it with `declare function guess`), and the base class `GuessGame` in C#. The harness builds it from the input `[n, pick]` and fails a case that calls it more than `2 * bits(n) + 2` times, so a linear scan does not pass.

## Steps

1. `lo = 1`, `hi = n`.
2. While `lo <= hi`: `mid = lo + (hi - lo) / 2`; `r = guess(mid)`.
3. If `r == 0` return `mid`; if `r < 0` set `hi = mid - 1`; else set `lo = mid + 1`.

## Complexity

- **Time:** O(log n) calls to `guess`.
- **Space:** O(1).
