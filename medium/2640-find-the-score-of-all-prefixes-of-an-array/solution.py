from typing import List


class Solution:
    def findPrefixScore(self, nums: List[int]) -> List[int]:
        ans, best, total = [], 0, 0
        for x in nums:
            best = max(best, x)  # max of the prefix so far
            total += x + best  # conversion value of x, added to the running score
            ans.append(total)
        return ans
