# 1354. Construct Target Array With Multiple Sums

**Difficulty:** Hard · **Tags:** Array, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/construct-target-array-with-multiple-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start from an array of ones of the same length as `target`. One move replaces any single entry with the sum of the whole current array. Decide whether some sequence of moves turns the ones into `target`.

## Idea

Going forward branches endlessly, but going backward is forced. After a move, the entry just written equals the old total, which is larger than every other entry (all entries are at least 1), so the largest entry of `target` must be the last one written. Its old value was `x - rest`, where `rest` is the sum of the other entries. Undo that repeatedly with a max-heap.

Subtracting one `rest` at a time is too slow (think `[1, 1000000000]`), but while `x` stays the largest we keep subtracting the same `rest`, so we can jump straight to `x % rest`.

## Steps

1. A single entry can only ever be 1.
2. Put all values in a max-heap and keep their total.
3. Repeat: pop the largest `x`; `rest = total - x`.
   - If `x == 1` (everything is 1) or `rest == 1` (two entries, the other is 1; every `[1, x]` is reachable), return true.
   - If `x <= rest`, the old value would be below 1: return false.
   - `prev = x % rest`; if it is 0, return false (the old value would be `rest` or 0, both impossible here).
   - Push `prev`, set `total = rest + prev`.

Totals reach about 5 * 10^13, so C# uses `long`; JavaScript doubles are exact at that size.

## Complexity

- **Time:** O(n log n + log(max) * log n): each modulo step at least halves the popped value, as in Euclid's algorithm.
- **Space:** O(n) for the heap.
