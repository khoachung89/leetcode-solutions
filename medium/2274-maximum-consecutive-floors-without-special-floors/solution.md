# 2274. Maximum Consecutive Floors Without Special Floors

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Floors `bottom..top` are rented, and a few of them (all inside that range) are reserved as special. Find the longest run of consecutive rented floors that contains no special floor.

## Idea

The special floors cut the range into pieces; the answer is the longest piece. After sorting the special floors, the pieces are: from `bottom` up to just below the first special floor (`first - bottom` floors), between each pair of neighbouring special floors (`next - prev - 1` floors), and from just above the last special floor to `top` (`top - last` floors). The range can be up to 10^9 floors, so we must work with the gaps, never with the floors themselves.

## Steps

1. Sort `special`.
2. Start with `max(special[0] - bottom, top - special[-1])`.
3. For each neighbouring pair, compare with `special[i] - special[i-1] - 1`.
4. Return the maximum.

## Complexity

- **Time:** O(k log k) for `k` special floors.
- **Space:** O(k) for the sorted copy.
