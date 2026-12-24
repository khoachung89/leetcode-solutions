# 2136. Earliest Possible Day of Full Bloom

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/earliest-possible-day-of-full-bloom/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each seed needs a number of days of planting work (done one day at a time, by a single worker, in any interleaving) and then grows by itself for a number of days. Find the earliest day on which every seed has bloomed.

## Idea

Interleaving planting work never helps: finishing one seed's planting before starting the next makes every seed finish planting no later. So we only choose an **order**. Planting time is spent regardless of order; what differs is how much growing overlaps with later planting. Seeds that grow longer should be planted first, so their long growth runs while the others are being planted.

Exchange argument: take two adjacent seeds planted A then B with `grow[A] < grow[B]`, and let `t` be the day B's planting ends. Then A blooms on `t - plant[B] + grow[A]` and B on `t + grow[B]`, so the pair is done on `t + grow[B]`. Swapped (B then A), B blooms on `t - plant[A] + grow[B]` and A on `t + grow[A]`, both strictly before `t + grow[B]`. Seeds outside the pair are unaffected, so the swap never hurts, and sorting by grow time descending is optimal.

## Steps

1. Sort the seed indices by `growTime` in descending order.
2. Walk the order, adding each `plantTime` to a running `day`; the seed blooms on `day + growTime`.
3. Return the maximum bloom day.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the index order.
