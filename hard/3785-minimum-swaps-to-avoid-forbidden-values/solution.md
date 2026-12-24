# 3785. Minimum Swaps to Avoid Forbidden Values

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two equal-length arrays: the values we own and, for every position, one value that position refuses. By swapping entries of the first array, reach a state where no position holds its refused value, with the fewest swaps (or report that it is impossible).

## Idea
**Feasibility.** A value `v` that appears `a` times in `nums` must be placed on positions that do not refuse it. There are `n - b` such positions when `v` appears `b` times in `forbidden`, so we need `a + b <= n` for every value. This is also enough (a Hall-type argument: the only obstacles are single values crowding the same refusing positions).

**Counting swaps.** Call a position *bad* if `nums[i] == forbidden[i]`; group bad positions by their value. Swapping two bad positions with *different* values fixes both at once, while two bad positions with the same value cannot help each other. So:
- every swap fixes at most two bad positions, giving at least `ceil(total / 2)` swaps;
- every swap touches at most one member of the largest group, giving at least `largest` swaps.

When the largest group is at most half of all bad positions, we can pair bad positions of different values (plus one extra swap with a good position if `total` is odd). Otherwise the largest group's leftovers are each swapped with a good position, which feasibility guarantees can take them. Both bounds are therefore reached, and the answer is `max(ceil(total / 2), largest)`. A brute-force BFS over all permutations of small inputs agrees with this formula.

## Steps
1. Count each value's occurrences in `nums` plus in `forbidden`; if any count exceeds `n`, return `-1`.
2. Count bad positions per value; let `total` be their number and `largest` the biggest group.
3. Return `max(ceil(total / 2), largest)`.

## Complexity
- **Time:** O(n) with hash maps.
- **Space:** O(n) for the counts.
