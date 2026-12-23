# 466. Count The Repetitions

**Difficulty:** Hard · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-the-repetitions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`str1` is `s1` written `n1` times and `str2` is `s2` written `n2` times. Find the largest `m` such that `str2` repeated `m` times can be obtained from `str1` by deleting characters (that is, it is a subsequence of `str1`).

## Idea

Matching a subsequence greedily is optimal: walk through `str1` and advance a pointer in `s2` whenever the characters agree. So the real question is how many whole copies of `s2` the greedy walk completes inside `n1` copies of `s1`; dividing by `n2` gives `m`.

Simulating all `n1 · len(s1)` characters (up to 10^8) is too slow. But the walk's state at the end of each copy of `s1` is just the position inside `s2`, which has only `len(s2)` possible values. Within `len(s2) + 1` copies a position repeats, and from that point the walk repeats the same block forever. So we record, for every position, after how many copies of `s1` it was first seen and how many copies of `s2` were done by then. When a position comes back, we know the length of one period (in copies of `s1`) and its gain (in copies of `s2`), skip as many whole periods as fit, and simulate the few copies left over.

## Steps

1. Keep `index` (position in `s2`), `count` (copies of `s2` completed) and `used` (copies of `s1` consumed).
2. Repeat while `used < n1`: run through one copy of `s1`, advancing `index` and `count`; increase `used`.
3. If `index` was seen before after `prevUsed` copies with `prevCount` completed, jump ahead by `cycles = (n1 - used) / (used - prevUsed)` whole periods, adding `cycles · (count - prevCount)` to `count`. Clear the record so the remainder is simulated plainly.
4. Otherwise record `index -> (used, count)`.
5. Return `count / n2` (integer division).

## Complexity

- **Time:** O(len(s1) · len(s2)): at most `len(s2) + 1` copies are simulated before the jump and fewer than one period after it.
- **Space:** O(len(s2)) for the record of positions.
