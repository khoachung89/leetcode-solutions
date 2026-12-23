# 458. Poor Pigs

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/poor-pigs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Exactly one of several buckets is poisoned. Pigs can drink from any set of buckets at the start of a round and, if they drank the poison, die when the round ends. Given how long a round takes and the total time available, find the fewest pigs that always identify the poisoned bucket.

## Idea

Think about **what a pig can tell us**, not about which buckets to feed it. With `T = minutesToTest / minutesToDie` rounds, one pig ends in one of `T + 1` observable states: it died after round 1, after round 2, ..., after round `T`, or it never died. With `p` pigs the outcomes combine, giving `(T + 1)^p` distinguishable results, so we need `(T + 1)^p >= buckets`.

That many pigs are also enough: write every bucket's index as a `p`-digit number in base `T + 1`. In round `r`, pig `k` drinks from every bucket whose `k`-th digit is `r` (and pigs that already died stop). A pig dying in round `r` reveals digit `r`; a surviving pig reveals digit 0. All digits are known at the end, so the bucket is known.

So the answer is the smallest `p` with `(T + 1)^p >= buckets`. Multiplying in a loop avoids floating-point logarithms, which can be off by one near exact powers (125 buckets with 5 states needs exactly 3 pigs).

## Steps

1. `states = minutesToTest / minutesToDie + 1` (integer division).
2. Start with `pigs = 0`, `capacity = 1`; while `capacity < buckets`, multiply `capacity` by `states` and increment `pigs`.
3. Return `pigs`.

## Complexity

- **Time:** O(log buckets).
- **Space:** O(1).
