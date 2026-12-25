# 1013. Partition Array Into Three Parts With Equal Sum

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an integer array can be cut into three non-empty consecutive pieces that all have the same sum.

## Idea

The three sums must each equal a third of the total, so the total must be divisible by 3. Then scan from the left with a running sum: cut as soon as it reaches the target, twice. Cutting at the earliest possible point never hurts, because it leaves the longest possible remainder. After two cuts the rest automatically sums to the target; it only has to be non-empty, so the scan stops one element before the end.

## Steps

1. Compute the total; if it is not divisible by 3, return false.
2. Scan indices `0 .. n - 2`, adding each value to a running sum.
3. When the running sum equals `total / 3`, count a part and reset the sum; on the second part, return true.
4. If the scan ends, return false.

With a target of 0 the stop before the last element matters: `[1, -1, 1, -1]` reaches 0 twice only by using the whole array, which would leave the third part empty.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
