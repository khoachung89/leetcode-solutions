# 452. Minimum Number of Arrows to Burst Balloons

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each balloon covers a closed interval on the x-axis. A vertical arrow shot at `x` bursts every balloon whose interval contains `x`. Find the fewest arrows that burst all balloons.

## Idea

Look at the balloon that **ends first**. Some arrow must hit it, at a point no later than its end. Moving that arrow right up to the end never loses anything: any balloon hit at an earlier point that is still open there also contains the end (it ends no earlier), and the arrow now possibly hits more balloons that start later. So the greedy choice is: shoot at the smallest end, discard everything that arrow bursts (all balloons that start at or before it), and repeat.

After sorting by end, this becomes one scan: keep the position of the last arrow; a balloon that starts after it is not burst and needs a new arrow at its own end. Touching intervals (`[1, 2]` and `[2, 3]`) share the point 2, so the test is a strict `start > arrow`.

Coordinates span the full 32-bit range, so comparators must not subtract (C# uses `CompareTo`), and the "no arrow yet" sentinel must be below every coordinate.

## Steps

1. Sort the balloons by their end.
2. `arrows = 0`, `arrow = -infinity`.
3. For each balloon: if `start > arrow`, add an arrow and set `arrow = end`.
4. Return `arrows`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(log n) to O(n), depending on the sort.
