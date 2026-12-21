from collections import Counter
from typing import List


class Solution:
    def rearrangeArray(self, nums: List[int]) -> List[int]:
        count = Counter(nums)
        values = sorted(count)
        ans = []
        for r in range(max(count.values())):
            for v in values:
                if count[v] > r:
                    ans.append(v)
        return ans
