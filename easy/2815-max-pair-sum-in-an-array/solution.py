from typing import List


class Solution:
    def maxSum(self, nums: List[int]) -> int:
        # best[d] = largest number seen so far whose biggest digit is d.
        best = [-1] * 10
        answer = -1
        for v in nums:
            d = max(int(ch) for ch in str(v))
            if best[d] >= 0:
                answer = max(answer, best[d] + v)
            best[d] = max(best[d], v)
        return answer
