from typing import List


class Solution:
    def minArraySum(self, nums: List[int], k: int) -> int:
        # best[r]: smallest dp value seen at a prefix whose sum is r modulo k
        best = {0: 0}
        dp = 0  # dp for the current prefix: smallest sum that can remain
        pre = 0
        for x in nums:
            pre = (pre + x) % k
            dp += x  # keep x
            if pre in best and best[pre] < dp:
                dp = best[pre]  # delete the block since that earlier prefix
            if pre not in best or dp < best[pre]:
                best[pre] = dp
        return dp
