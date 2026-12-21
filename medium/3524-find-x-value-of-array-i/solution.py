from typing import List


class Solution:
    def resultArray(self, nums: List[int], k: int) -> List[int]:
        result = [0] * k
        ending = [0] * k  # ending[r]: subarrays ending at the current index with product % k == r
        for x in nums:
            x %= k
            nxt = [0] * k
            nxt[x] += 1  # the subarray made of x alone
            for r in range(k):
                if ending[r]:
                    nxt[r * x % k] += ending[r]
            ending = nxt
            for r in range(k):
                result[r] += ending[r]
        return result
