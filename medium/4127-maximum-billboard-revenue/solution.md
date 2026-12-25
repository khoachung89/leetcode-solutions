# 4127. Maximum Billboard Revenue

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-billboard-revenue/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Cities sit at increasing positions on a line, each with a revenue. Choose cities for billboards so that any two chosen cities are at least `gap` apart. Optionally one chosen billboard can be digital: it earns `boost` times its revenue but needs every other billboard at least `2 * gap` away. Maximise the total revenue.

## Idea
Without the digital billboard this is weighted interval scheduling on a line: `left[i + 1] = max(left[i], revenue[i] + left[p])`, where `p` counts the cities at least `gap` to the left of city `i` (found by binary search on the sorted positions). Build the mirror table `right[i]` for suffixes the same way.

If city `d` is digital, the rest of the plan splits into two independent halves: cities at positions `<= positions[d] - 2*gap` and cities at positions `>= positions[d] + 2*gap`. Any city from the left half and any from the right half are at least `4*gap` apart, so their spacing rule is automatic, and each half is exactly a prefix or a suffix. The best total with `d` digital is therefore `boost * revenue[d] + left[lo] + right[hi]`, with `lo` and `hi` found by binary search. Take the maximum over all `d` and the plain plan `left[n]`.

## Steps
1. Fill `left` from the front and `right` from the back with the scheduling recurrence.
2. Start with `best = left[n]`.
3. For every city `d`, binary-search `lo` (cities at most `positions[d] - 2*gap`) and `hi` (first city at least `positions[d] + 2*gap`) and update `best`.
4. Return `best` (64-bit: `boost * revenue` alone can reach `10^10`).

## Complexity
- **Time:** O(n log n).
- **Space:** O(n).
