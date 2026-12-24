# 4109. Count Valid Suffix Sorts II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sliding Window, Rolling Hash, String Matching, Counting, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/count-valid-suffix-sorts-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each start index `i` turns `nums` into a new array: the part before `i` stays, the rest is sorted from largest to smallest. `target` is longer than `nums`; for every window of `target` with the length of `nums`, count how many `i` produce exactly that window.

## Idea
From part I (4107): an index `i` produces a window `W` exactly when

- `W` and `nums` hold the same multiset of values,
- `i <= L`, where `L` is the common prefix length of `nums` and `W` (and `i <= n - 1`),
- `i >= s`, where `s` is the start (inside `W`) of the longest non-increasing suffix of `W`.

So each window's answer is `max(0, min(L, n - 1) - s + 1)` when the multisets agree, else 0. Each of the three ingredients can be computed for all windows at once:

- **Multiset:** slide the window and keep a counter `diff[v] = count in nums - count in window`, plus the number of values whose `diff` is not zero. The window matches when that number is 0.
- **Common prefix:** the Z-function of `nums + [separator] + target` gives, at the position of `target[k]`, the length of the longest common prefix of `nums` and `target[k..]`.
- **Non-increasing suffix:** `runStart[j]` is the start of the non-increasing run of `target` that ends at `j` (`runStart[j] = runStart[j-1]` if `target[j-1] >= target[j]`, else `j`). For the window starting at `k`, `s = max(runStart[k+n-1], k) - k`.

## Steps
1. Build `s = nums + [-1] + target` and its Z-array.
2. Build `runStart` over `target`.
3. Initialise `diff` from `nums` minus the first window; track how many entries are non-zero.
4. For each window start `k` (sliding `diff` by one element in and one out), if no entry is non-zero, set `ans[k] = max(0, min(z[n+1+k], n-1) - (max(runStart[k+n-1], k) - k) + 1)`.

## Complexity
- **Time:** O(n + m): Z-function, one pass for `runStart`, one sliding pass.
- **Space:** O(n + m).
