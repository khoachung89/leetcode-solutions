# 3919. Minimum Cost to Move Between Indices

**Difficulty:** Medium · **Tags:** Array, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-move-between-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A sorted array of distinct integers is given. From any index you may jump anywhere, paying the difference of the two values, or step to your "closest" neighbour (the adjacent index whose value is nearer, the left one on a tie) for a flat cost of 1. Answer many queries: the cheapest way to get from one index to another.

## Idea
A long jump from `a` to `b` costs exactly the sum of the gaps it passes over, so it is never cheaper than walking the same stretch one neighbour at a time, where each single step costs at most its gap. Any route from `l` to `r` must cross every gap between them in the right direction at least once, and turning back only adds cost. So the answer is the sum, over the gaps between `l` and `r`, of the cheapest way to cross each gap in the needed direction:
- crossing gap `i -> i + 1` to the right costs 1 if `closest(i) = i + 1`, otherwise the gap itself;
- crossing it to the left (`i + 1 -> i`) costs 1 if `closest(i + 1) = i`, otherwise the gap.

Because the values are distinct integers, every gap is at least 1, so the flat step is never worse when it is available. Two prefix-sum arrays, one per direction, answer each query in O(1).

## Steps
1. Compute `closest(i)` for every index (ends have only one neighbour; ties go left).
2. Build `right[i + 1] = right[i] + rightCost(i)` and `left[i + 1] = left[i] + leftCost(i)`.
3. For a query `(l, r)`: if `l <= r` answer `right[r] - right[l]`, else `left[l] - left[r]`.

The largest answer is at most `max - min <= 2 * 10^9`, which still fits a signed 32-bit integer; C# sums in `long` anyway.

## Complexity
- **Time:** O(n + q).
- **Space:** O(n).
