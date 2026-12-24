# 3569. Maximize Count of Distinct Primes After Split

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Segment Tree, Number Theory, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

After each point update of an array, cut it into a non-empty prefix and suffix so that (distinct primes in the prefix) + (distinct primes in the suffix) is as large as possible, and report that value.

## Idea

Every distinct prime in the array counts at least once, whatever the cut. It counts **twice** exactly when the prefix holds one of its occurrences and the suffix holds another, i.e. when the cut `k` (prefix length) satisfies `first(p) < k <= last(p)`. So the answer is

`(number of distinct primes) + max over k of (how many primes have first < k <= last)`.

Each prime adds +1 to a contiguous range of cut positions. A segment tree with range add and global max keeps the second term; an update only moves the `first`/`last` of at most two primes. To track `first` and `last` per prime under updates we keep a min-heap and a max-heap of its positions with lazy deletion: a heap top is valid only while the array still holds that prime at that index.

## Steps

1. Sieve primes up to the largest value that appears.
2. For each prime, push its positions into its two heaps and count it; then add +1 on cuts `[first + 1, last]` for every prime.
3. For a query `(i, val)` with a new value: if the old value is prime, remove its range, take `i` out (set the array cell to a sentinel), decrease its count and add its new range back if it still occurs.
4. If `val` is prime, remove its current range (if any), insert `i`, and add its new range. Write `val` into the array.
5. Record `distinct + tree max`.

## Complexity

- **Time:** O((n + q) log n) plus the sieve O(V log log V); every heap entry is pushed once and popped at most once.
- **Space:** O(n + q + V).
