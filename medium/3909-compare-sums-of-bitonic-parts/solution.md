# 3909. Compare Sums of Bitonic Parts

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/compare-sums-of-bitonic-parts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The array rises strictly to one peak and then falls strictly. Compare the sum of the rising part (start to peak) with the sum of the falling part (peak to end), the peak counting in both: return 0 if the rising part is larger, 1 if the falling part is larger, -1 on a tie.

## Idea
Because the array is strictly bitonic, the peak is the first index whose right neighbour is smaller. Find it with one scan, then add up the two parts. The peak belongs to both sums, so it cancels out in the comparison, but adding it to both is simplest. The sums can reach 10^14, so use 64-bit integers.

## Steps
1. Move `peak` right while the next value is larger.
2. `ascending = sum(nums[0..peak])`, `descending = sum(nums[peak..n-1])`.
3. Return 0, 1 or -1 according to the comparison.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
