from collections import Counter
from typing import List


class Solution:
    def isPossibleDivide(self, nums: List[int], k: int) -> bool:
        if len(nums) % k:
            return False
        count = Counter(nums)
        for start in sorted(count):
            c = count[start]
            if c == 0:
                continue
            # The smallest value left must begin c groups: start, start+1, ..., start+k-1.
            for v in range(start, start + k):
                if count[v] < c:
                    return False
                count[v] -= c
        return True
