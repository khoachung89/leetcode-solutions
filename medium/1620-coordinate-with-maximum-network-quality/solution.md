# 1620. Coordinate With Maximum Network Quality

**Difficulty:** Medium · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/coordinate-with-maximum-network-quality/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each tower sits on an integer point and has a base strength. A point receives from every tower within the given radius a signal equal to the strength divided by one plus the Euclidean distance, rounded down; its quality is the sum. Return the integer point with the highest quality, breaking ties by the smallest x, then the smallest y.

## Idea

Coordinates are tiny (at most 50 in each direction) and there are at most 50 towers, so we can simply try every integer point in the bounding box from the origin to the largest tower coordinates and compute its quality directly. A point beyond every tower's x or y can never beat the point clamped back into the box, because moving towards the towers only shortens distances. Scanning x and then y in increasing order and replacing the answer only on a strictly larger quality gives the tie-break for free.

## Steps

1. Find the largest tower x and y.
2. For every `x` in `0..maxX` and `y` in `0..maxY`, add `floor(q / (1 + d))` for each tower whose squared distance is at most `radius²`.
3. Keep the first point with a strictly higher total. Start with `[0, 0]` and quality 0, so if no point gets any signal the answer is `[0, 0]`.

Comparing squared distances avoids rounding errors in the "within the radius" test.

## Complexity

- **Time:** O(X · Y · T) with X, Y ≤ 51 and T ≤ 50 towers, about 130,000 steps.
- **Space:** O(1).
