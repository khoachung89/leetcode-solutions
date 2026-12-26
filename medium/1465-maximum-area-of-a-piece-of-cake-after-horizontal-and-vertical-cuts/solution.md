# 1465. Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rectangular cake of height `h` and width `w` is cut along every given horizontal and vertical position. Return the area of the largest resulting piece, modulo `10^9 + 7`.

## Idea

Every piece is one horizontal strip crossed with one vertical strip, and any strip can be combined with any other. So the largest piece is simply the tallest strip times the widest strip, and the two directions can be solved independently. The strips' sizes are the gaps between consecutive sorted cuts, counting the two edges of the cake.

## Steps

1. Sort the horizontal cuts; the tallest strip is the largest of the first cut, `h -` last cut, and every gap between neighbours.
2. Do the same for the vertical cuts with `w`.
3. Multiply in 64-bit (or BigInt) arithmetic and take the result modulo `10^9 + 7`.

The modulo must be applied only after finding the maximum, never to the gaps before comparing them. In JavaScript the product of two values near `10^9` exceeds the exact range of a double, hence BigInt.

## Complexity

- **Time:** O(a log a + b log b) for the two sorts.
- **Space:** O(a + b) for the sorted copies.
