# 1703. Minimum Adjacent Swaps for K Consecutive Ones

**Difficulty:** Hard · **Tags:** Array, Greedy, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a 0/1 array and `k`, find the fewest swaps of neighbouring elements needed so that some `k` ones stand next to each other.

## Idea

Swapping neighbours never lets two ones cross usefully, so the best plan picks `k` ones that are consecutive in the list of one-positions `p` and slides them together. Moving ones at positions `p[l..l+k-1]` onto cells `s, s+1, ..., s+k-1` costs `sum |p[l+j] - (s + j)|`. Subtracting the index shifts the problem: with `q[i] = p[i] - i`, the cost becomes `sum |q[l+j] - s'|` for one free target `s'`, which is minimised by the median of the window.

Since `q` is non-decreasing, the median of window `l..l+k-1` is `q[mid]` with `mid = l + k/2`, and prefix sums of `q` give the window cost in O(1):

- left part: `q[mid] * (mid - l) - (sum of q[l..mid-1])`
- right part: `(sum of q[mid+1..r]) - q[mid] * (r - mid)`

Slide the window over all `m - k + 1` positions and keep the minimum. The total can exceed 32 bits in the intermediate sums, so C# uses `long`.

## Steps

1. Collect `q[i] = p[i] - i` for every one, where `p[i]` is the position of the `i`-th one.
2. Build prefix sums of `q`.
3. For each window of `k` consecutive entries, compute the distance sum to its median with the prefix sums.
4. Return the smallest window cost.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for `q` and its prefix sums.
