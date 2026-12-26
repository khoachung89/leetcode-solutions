# 313. Super Ugly Number

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/super-ugly-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a positive integer "super ugly" when all of its prime factors come from a given sorted list of primes (1 counts as the first one). Return the `n`-th such number in increasing order.

## Idea

Every super ugly number after 1 is a smaller super ugly number times one of the primes. So for each prime `p` the sequence `ugly[0]*p, ugly[1]*p, ...` is sorted, and the answer list is the merge of these `k` sorted streams with duplicates removed. Keep one pointer per prime into the list built so far; the next number is the smallest current candidate. Every prime whose candidate equals that minimum advances its pointer, which is what stops a value like 14 (= 2·7 = 7·2) from appearing twice.

## Steps

1. `ugly[0] = 1`; for each prime `j`, `idx[j] = 0` and `next[j] = primes[j]`.
2. For `i` from 1 to `n - 1`:
   - `ugly[i] = min(next)`;
   - for every `j` with `next[j] == ugly[i]`: `idx[j] += 1`, `next[j] = ugly[idx[j]] * primes[j]`.
3. Return `ugly[n - 1]`.

Candidates can pass the 32-bit range even though the answer fits, so C# keeps them in `long`.

## Complexity

- **Time:** O(n · k) for `k` primes (a min-heap would give O(n log k)).
- **Space:** O(n + k).
