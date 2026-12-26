# 1590. Make Sum Divisible by P

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/make-sum-divisible-by-p/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove the shortest contiguous subarray (possibly empty, but not the whole array) so that the sum of what is left is divisible by `p`. Return its length, or `-1` if no such removal exists.

## Idea

Let `need = total mod p`. If it is 0, remove nothing. Otherwise the removed subarray must have sum ≡ `need` (mod p). With prefix sums, the subarray `(j, i]` has sum `prefix[i] - prefix[j]`, so we need `prefix[j] ≡ prefix[i] - need` (mod p).

Walking left to right, store for each prefix remainder the **latest** index where it appeared (later means a shorter subarray). At index `i`, look up the remainder `(prefix[i] - need) mod p`; if found at `j`, the candidate length is `i - j`. Removing all `n` elements is not allowed, so a best length of `n` means `-1`.

Keeping every prefix reduced mod `p` stops the sums from growing past about `2p`, so 32-bit-safe arithmetic (or 64-bit in C#) is enough.

## Steps

1. Compute `need = sum(nums) mod p`; return 0 if it is 0.
2. Map `last = {0: -1}`, `prefix = 0`, `best = n`.
3. For each `i`: update `prefix = (prefix + nums[i]) mod p`; look up `want = (prefix - need + p) mod p`; if present at `j`, set `best = min(best, i - j)`; then set `last[prefix] = i`.
4. Return `best` if it is less than `n`, otherwise `-1`.

## Complexity

- **Time:** O(n), one pass with O(1) average map operations.
- **Space:** O(min(n, p)) for the map.
