# 3599. Partition Array to Minimize XOR

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/partition-array-to-minimize-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into exactly `k` non-empty contiguous parts so that the largest XOR of a part is as small as possible, and return that value.

## Idea

XOR does not behave monotonically (adding an element can lower a part's XOR), so binary search or greedy cutting does not work. With `n <= 250`, a partition DP is the direct route. Prefix XORs give any part's XOR in O(1): `px[i] ^ px[p]` for `nums[p..i-1]`.

`dp[j][i]` = best largest-part XOR for the first `i` elements in `j` parts:
`dp[j][i] = min over p of max(dp[j-1][p], px[i] ^ px[p])`, with `dp[1][i] = px[i]`. Only the previous layer is kept.

## Steps

1. Build `px`.
2. Initialise the one-part layer, then build layers `2..k`, letting `p` range from `j-1` to `i-1`.
3. Return `dp[k][n]`.

## Complexity

- **Time:** O(k n^2).
- **Space:** O(n).
