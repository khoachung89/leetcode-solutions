from typing import List


class Solution:
    def minDifference(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        MAXV = 100
        # pre[i][v] = how many times value v occurs in nums[0..i-1]
        pre = [[0] * (MAXV + 1)]
        for x in nums:
            row = pre[-1][:]
            row[x] += 1
            pre.append(row)
        ans = []
        for l, r in queries:
            hi, lo = pre[r + 1], pre[l]
            best = float("inf")
            last = -1  # previous value present in the range
            for v in range(1, MAXV + 1):
                if hi[v] - lo[v] > 0:
                    if last != -1 and v - last < best:
                        best = v - last
                    last = v
            ans.append(-1 if best == float("inf") else best)
        return ans
