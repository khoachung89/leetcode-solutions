# 3961. Maximize Sum of Device Ratings

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximize-sum-of-device-ratings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Every device holds `n` units and its rating is its smallest unit. Each device may act as a source once, handing one of its units to another device. Maximise the sum of ratings.

## Idea
**Upper bound.** A device that gave away one of its own units still holds the other `n - 1`, so its rating is at most its second smallest unit `b`. A device that gave nothing away (or gave away a unit it had received) keeps all of its own units, so its rating is at most its smallest unit `a <= b`. Finally, the overall smallest unit `u` ends up in some device `h`, whose rating is then at most `u`. Hence the total is at most `u + sum of b over devices other than h`, which is largest when `h` is the device with the smallest `b`: `u + sum(b) - min(b)`.

**Reaching it.** Let `h` be the device with the smallest `b`. Every other device gives its smallest unit to `h`. Each of them now rates its `b`, and `h` holds the overall smallest unit, so it rates exactly `u`. The bound is met.

With `n == 1` a source becomes empty (rating 0), and the total of all ratings can never exceed the sum of all units, so we do nothing and return that sum.

## Steps
1. If `n == 1`, return the sum of all units.
2. For each device find its two smallest units `a` and `b`.
3. Return `min(a) + sum(b) - min(b)`.

## Complexity
- **Time:** O(m * n).
- **Space:** O(1).
