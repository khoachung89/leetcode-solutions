from typing import List


class Solution:
    def canEat(self, candiesCount: List[int], queries: List[List[int]]) -> List[bool]:
        # pre[t] = number of candies of all types before type t
        pre = [0]
        for c in candiesCount:
            pre.append(pre[-1] + c)
        ans = []
        for t, day, cap in queries:
            # By the end of `day` we have eaten between day + 1 and (day + 1) * cap candies.
            # Type t is reached once more than pre[t] are eaten and runs out after pre[t + 1].
            ans.append(day + 1 <= pre[t + 1] and (day + 1) * cap > pre[t])
        return ans
