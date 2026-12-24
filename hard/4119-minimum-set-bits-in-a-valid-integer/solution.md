# 4119. Minimum Set Bits in a Valid Integer

**Difficulty:** Hard · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Take the bitwise AND of every window of length `k`. Find a positive integer `y` that shares at least one set bit with each of those AND values, using as few set bits as possible, or return -1 if no such `y` exists.

## Idea
Two independent parts.

**1. The window ANDs.** Cut the array into blocks of length `k`. A window either is a whole block or consists of a suffix of one block followed by a prefix of the next. With `pre[i]` (AND from the start of `i`'s block to `i`) and `suf[i]` (AND from `i` to the end of its block), the window starting at `i` has AND `suf[i] & pre[i + k - 1]`. O(n), no per-bit counters needed.

If any window AND is 0, nothing can intersect it: return -1.

**2. Hitting every AND value.** Values are below 2^17, so there are at most 2^17 candidate `y`. `y` fails exactly when some window AND `x` has no bit in common with `y`, i.e. `x` is a submask of the complement `~y`. So compute, for every mask `m`, `has[m]` = "some `x` is a submask of `m`". That is the classic sum-over-subsets (SOS) transform: start with `has[x] = 1` for every `x`, then for each bit `b` and each mask `m` containing `b`, `has[m] |= has[m without b]`.

Then `y` is valid iff `has[full ^ y] == 0`, and the answer is the smallest popcount among valid `y`. Choosing `y` = all bits is always valid when no AND is 0, so an answer exists.

## Steps
1. Build `pre` and `suf` inside blocks of length `k`; collect every window AND. Return -1 if one is 0.
2. Let `bits` be the bit length of the largest AND and `full = 2^bits - 1`.
3. Mark `has[x]`, run the SOS transform over `bits` bits.
4. Return the minimum popcount of `y` in `1..full` with `has[full ^ y] == 0`.

## Complexity
- **Time:** O(n + B · 2^B) with B = 17.
- **Space:** O(n + 2^B).
