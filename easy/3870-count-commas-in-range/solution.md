# 3870. Count Commas in Range

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/count-commas-in-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Write every integer from 1 to `n` with thousands separators (a comma between each group of three digits, counted from the right). How many commas are written in total? Here `n` is at most 10^5.

## Idea
Instead of asking "how many commas does each number have", ask "how many numbers carry the k-th comma". A number has its first comma exactly when it is at least 1,000, its second when it is at least 1,000,000, and so on. So the total is the sum, over the thresholds `1000, 10^6, ...` not above `n`, of `n - threshold + 1`.

With `n <= 10^5` a loop over all numbers would also pass, but the formula is just as short and also solves the large version (3871).

## Steps
1. Start with `threshold = 1000` and `total = 0`.
2. While `threshold <= n`, add `n - threshold + 1` and multiply `threshold` by 1000.
3. Return `total`.

## Complexity
- **Time:** O(log n), one step per group of three digits.
- **Space:** O(1).
