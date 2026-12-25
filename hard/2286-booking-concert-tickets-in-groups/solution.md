# 2286. Booking Concert Tickets in Groups

**Difficulty:** Hard · **Tags:** Binary Search, Design, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/booking-concert-tickets-in-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a ticket system for a hall of `n` rows with `m` seats each, where every row fills from seat 0 upward. A `gather` request wants `k` adjacent seats in a single row no higher than `maxRow` and takes the lowest such row (returning the row and first seat, or nothing). A `scatter` request wants `k` seats anywhere in rows up to `maxRow`, taking the lowest rows and seats first, and succeeds only if all `k` fit.

## Idea

Because each row fills from the left, a row is fully described by its number of free seats, and its free seats are always one block at the end. So:

- `gather` needs the **leftmost row in `[0, maxRow]` whose free count is at least `k`**. A segment tree storing the maximum free count of each range answers that by descending: go left if the left half's maximum is big enough (and lies within `maxRow`), otherwise right. The first seat is `m - free[row]`.
- `scatter` needs the **total free seats in `[0, maxRow]`**; the same tree also stores range sums. If the total is enough, fill rows from the lowest non-full one upward. Keep a pointer to the first row that is not full: every row this loop empties is never visited again, so the filling is amortized O(log n) per call.

Totals can reach `n * m = 5 * 10^13`, which needs 64-bit sums in C# (JavaScript doubles hold it exactly).

## Steps

1. Keep `free[row]` (initially `m`) and a segment tree over rows with `max` and `sum` of `free`; keep `first = 0`.
2. `gather(k, maxRow)`: descend the tree for the leftmost row `<= maxRow` with `max >= k`. If none, return empty. Otherwise record `seat = m - free[row]`, subtract `k`, update the tree, return `[row, seat]`.
3. `scatter(k, maxRow)`: if the sum over `[0, maxRow]` is below `k`, return false. Else, while `k > 0`, take `min(k, free[first])` seats from row `first`, update the tree, and advance `first` when that row becomes full. Return true.

## Complexity

- **Time:** O(log n) per `gather`; O(log n) per `scatter` plus O(log n) for each row it fills completely, which happens at most `n` times overall.
- **Space:** O(n) for the tree and the row counters.
